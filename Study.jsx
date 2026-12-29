import React, { useState } from "react";
import { Trash2, Flame, Award, Check } from "lucide-react";
const stamp = (t) => {
  const x = new Date(t);
  return [
    x.getFullYear(),
    String(x.getMonth() + 1).padStart(2, "0"),
    String(x.getDate()).padStart(2, "0"),
  ].join("-");
};
const serial = (d) => Date.parse(d + "T00:00:00Z") / 86400000;
export function Rewards({ s, now }) {
  const days = [...new Set(s.log.map((l) => serial(stamp(l.at))))].sort(
    (a, b) => b - a,
  );
  let run = 0,
    best = 0,
    current = 0;
  days.forEach((d, i) => {
    run = days[i - 1] === d + 1 ? run + 1 : 1;
    best = Math.max(best, run);
    if (run === i + 1 && days[0] >= serial(stamp(now)) - 1) current = run;
  });
  return (
    <div className="week">
      <b className="flex items-center gap-2">
        <Flame color="#ffc392" />
        {current} day streak · Best {best}
      </b>
      {[
        [s.log.length > 0, "First focus"],
        [best >= 3, "Three days in a row"],
        [s.log.reduce((a, l) => a + l.min, 0) >= 300, "Five hours focused"],
        [best >= 7, "Seven days in a row"],
      ].map(([earned, title]) => (
        <p
          key={title}
          className="flex gap-2 items-center mt-3 text-sm"
          style={{ color: earned ? "#ffdbb8" : "#c4bcd5" }}
        >
          <Award size={17} />
          {title} · {earned ? "Earned" : "Locked"}
        </p>
      ))}
    </div>
  );
}
export function Study({ s, patch, open, now,first=0 }) {
  const [tab, choose] = useState(first),
    [date, pick] = useState(stamp(now)),
    list = s.plan || [],
    today = stamp(now);
  function edit(row) {
    patch({ plan: list.map((t) => (t === row ? { ...t, done: !t.done } : t)) });
  }
  return (
    <div className="extra study">
      <div className="flex gap-1">
        {["Planner", "Exams", "Scenes"].map((l, i) => (
          <button key={l} aria-pressed={tab === i} onClick={() => choose(i)}>
            {l}
          </button>
        ))}
      </div>
      {tab === 2 ? (
        <div>
          {["Moonlit lake", "Coral dunes", "Glacier peaks"].map((l, i) => (
            <button
              className={"sceneChoice theme" + i}
              key={l}
              aria-pressed={(s.theme || 0) === i}
              onClick={() => {
                patch({ theme: i,landscape:true });
                open("");
              }}
            >
              {l}
              {s.theme === i && " ✓"}
            </button>
          ))}
        </div>
      ) : (
        <>
          <form
            key={tab}
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget),
                name = f.get("name").trim();
              if (!name) return;
              patch({
                plan: [
                  ...list,
                  {
                    name,
                    id: Date.now(),
                    date: tab ? f.get("date") : date,
                    time: f.get("time") || "",
                    exam: !!tab,
                    done: false,
                  },
                ],
              });
              e.currentTarget.reset();
            }}
          >
            {tab === 0 && (
              <label>
                Study date
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => pick(e.target.value)}
                />
              </label>
            )}
            <input
              required
              name="name"
              maxLength={70}
              placeholder={tab ? "Exam name" : "Study topic"}
            />
            {tab ? (
              <label>
                Exam date
                <input name="date" type="date" min={today} required />
              </label>
            ) : (
              <label>
                Start time
                <input type="time" name="time" required />
              </label>
            )}
            <button className="w-full">
              + {tab ? "Add exam" : "Plan session"}
            </button>
          </form>
          {list
            .filter((t) => (tab ? t.exam : !t.exam && t.date === date))
            .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
            .map((t) => {
              const days = serial(t.date) - serial(today);
              return (
                <div
                  key={t.id}
                  className="flex gap-2 items-center border-t border-white/20 py-3"
                >
                  {!tab && (
                    <button
                      aria-label="Mark session"
                      aria-pressed={t.done}
                      onClick={() => edit(t)}
                    >
                      <Check size={15} />
                    </button>
                  )}
                  <div className="min-w-0 flex-1 break-words">
                    <b style={{ textDecoration: t.done ? "line-through" : "" }}>
                      {t.name}
                    </b>
                    <small className="block">
                      {tab
                        ? t.date +
                          " · " +
                          (days > 0
                            ? days + " days left"
                            : days === 0
                              ? "Today"
                              : "Past")
                        : t.time}
                    </small>
                  </div>
                  {!tab && !t.done && (
                    <button
                      onClick={() => {
                        patch({ task: t.name, taskId: null });
                        open("");
                      }}
                    >
                      Use
                    </button>
                  )}
                  <button
                    aria-label="Remove entry"
                    onClick={() => patch({ plan: list.filter((x) => x !== t) })}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              );
            })}
        </>
      )}
    </div>
  );
}
