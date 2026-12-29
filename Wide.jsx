import React from "react";
import {
  Waves,
  Timer,
  ListChecks,
  CalendarDays,
  ChartNoAxesColumn,
  Headphones,
  Settings2,
  Plus,
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Bell,
  BellOff,
  ChevronRight,
  Check,
  Target,
  GraduationCap,
  Clock3,
  Mountain,
} from "lucide-react";
const Art = React.memo(function Art() {
  let seed = 61;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return (
    <svg
      className="art"
      viewBox="0 0 900 340"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sunset" x2="0" y2="1">
          <stop stopColor="#c6d9f0" />
          <stop offset=".48" stopColor="#ffddbb" />
          <stop offset=".82" stopColor="#ffa26c" />
        </linearGradient>
        <linearGradient id="veil">
          <stop stopColor="#edf3fa" />
          <stop offset=".35" stopColor="#edf3fa" stopOpacity=".95" />
          <stop offset=".68" stopColor="#edf3fa" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="halo">
          <stop stopColor="#fff9c2" />
          <stop offset="1" stopColor="#ffb672" stopOpacity="0" />
        </radialGradient>
        <path
          id="pine"
          d="M0 0L-6 20 -3 19 -10 35 -6 33 -14 50 -8 48 -18 66 18 66 8 48 14 50 6 33 10 35 3 19 6 20Z"
        />
      </defs>
      <rect width="900" height="340" fill="url(#sunset)" />
      <circle cx="678" cy="147" r="174" fill="url(#halo)" />
      <circle cx="678" cy="147" r="52" fill="#fffae0" />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d="M0 9 Q20 1 42 5 Q63 -7 90 4 Q117 4 128 9Z"
          fill="#fff8ee"
          opacity=".6"
          transform={
            "translate(" +
            [475, 743, 560, 825][i] +
            " " +
            [96, 77, 119, 108][i] +
            ")"
          }
        />
      ))}
      {["#efad91", "#d38e83", "#996f80", "#59577a", "#303e60", "#192d47"].map(
        (color, i) => {
          let line = "M0 380",
            trees = [],
            v = 0;
          for (let x = 0; x <= 904; x += 4) {
            v = 0.82 * v + (r() - 0.5) * 6;
            const y =
              198 +
              32 * i -
              Math.abs(x - 671) * (0.26 + i * 0.035) +
              Math.sin(x * 0.024 + i * 3) * 17 +
              Math.sin(x * 0.056 + i) * 6 +
              v;
            line += "L" + x + " " + y.toFixed(1);
            if (i >= 3 && x > 370) {
              const h =
                (0.06 + r() ** 3 * 0.82) *
                (i - 2) *
                (0.13 + Math.abs(x - 670) / 400);
              trees.push(
                <use
                  key={x}
                  href="#pine"
                  transform={
                    "translate(" +
                    x +
                    " " +
                    (y - h * 65 + 4) +
                    ") scale(" +
                    h +
                    ")"
                  }
                />,
              );
            }
          }
          return (
            <g fill={color} key={i}>
              <path d={line + "V380Z"} />
              {trees}
            </g>
          );
        },
      )}
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d="M-10 -4Q-4 -4 0 1 Q4 -5 11 -6"
          fill="none"
          stroke="#594c5d"
          strokeWidth="1.6"
          transform={
            "translate(" +
            [542, 570, 595, 582, 614][i] +
            " " +
            [70, 56, 72, 85, 63][i] +
            ") scale(" +
            (i % 2 ? 0.85 : 0.55) +
            ")"
          }
        />
      ))}
      <rect width="900" height="340" fill="url(#veil)" />
    </svg>
  );
});
export default function Wide({
  s,
  patch,
  open,
  now,
  today,
  select,
  labels,
  preset,
  remaining,
  time,
  toggle,
  msg,
  offline,
  chimeToggle,
}) {
  const dt = new Date(now),
    day = new Date(now - dt.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  const tasks = s.tasks || [],
    exams = (s.plan || [])
      .filter((t) => t.exam && t.date >= day)
      .sort((a, b) => a.date.localeCompare(b.date));
  const events = (s.plan || [])
    .filter((t) => !t.exam && t.date === day)
    .sort((a, b) => a.time.localeCompare(b.time));
  const goal = Math.min(100, Math.round((100 * today.length) / s.goal));
  return (
    <>
      <div className="top">
        <h1>
          <Waves />
          FocusFlow
        </h1>
        {[
          [Timer, "Focus"],
          [ListChecks, "Tasks"],
          [CalendarDays, "Study hub"],
          [ChartNoAxesColumn, "Dashboard"],
        ].map(([I, n], i) => (
          <button
            key={n}
            onClick={() =>
              i ? open(n) : document.querySelector(".launch").focus()
            }
          >
            <I />
            {n}
          </button>
        ))}
        <div className="spacer" />
        <button
          aria-label="Toggle chime"
          title="Toggle chime"
          onClick={chimeToggle}
        >
          {s.sound ? <Bell /> : <BellOff />}
        </button>
        <button
          aria-label="Settings"
          title="Settings"
          onClick={() => open("Settings")}
        >
          <Settings2 />
        </button>
      </div>
      <div className="heading">
        <h2>{s.person ? "Welcome, " + s.person : "Focus workspace"}</h2>
        <input
          className="subject"
          list="subjects"
          aria-label="Subject"
          placeholder="Subject · General"
          maxLength={45}
          value={s.subject || ""}
          onChange={(e) => patch({ subject: e.target.value })}
        />
        <datalist id="subjects">
          {[...new Set(s.log.map((l) => l.subject).filter(Boolean))].map(
            (n) => (
              <option key={n}>{n}</option>
            ),
          )}
        </datalist>
        <span>
          <CalendarDays />
          {dt.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </span>
      </div>
      <div className={"hero " + (s.landscape ? "live" : "")}>
        {!s.landscape &&
          (s.wall ? <img className="art" src={s.wall} alt="" /> : <Art />)}
        <div className="segment">
          {labels.map((n, i) => (
            <button
              key={n}
              aria-pressed={s.mode === i}
              onClick={() => {
                if (
                  s.mode !== i &&
                  (!s.end || confirm("Reset and switch mode?"))
                )
                  select(i);
              }}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="digits" role="timer">
          {time}
        </div>
        <div className="lengths">
          {[5, 15, 25, 45].map((n) => (
            <button
              key={n}
              aria-pressed={s.times[s.mode] === n}
              onClick={() => preset(n)}
            >
              {n} min
            </button>
          ))}
        </div>
        <div className="actions">
          <button className="launch" onClick={toggle}>
            {s.end ? <Pause /> : <Play />}
            {s.end
              ? "Pause"
              : remaining < s.times[s.mode] * 60
                ? "Resume"
                : s.mode
                  ? "Start break"
                  : "Start focus"}
          </button>
          <button
            aria-label="Reset"
            title="Reset"
            onClick={() => select(s.mode)}
          >
            <RotateCcw />
          </button>
          <button
            aria-label="Skip"
            title="Skip interval"
            onClick={() => select(s.mode ? 0 : 1)}
          >
            <SkipForward />
          </button>
        </div>
        <div className="status" role="status">
          {offline
            ? "Storage unavailable"
            : msg ||
              s.task ||
              (s.end
                ? "Ends at " +
                  new Date(s.end).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "Space to start or pause")}
        </div>
        <button className="scenic" onClick={() => open("Scenes")}>
          <Mountain />
          Scenes
        </button>
      </div>
      <div className="card daily">
        <h3>
          Daily progress
          <button aria-label="View dashboard" onClick={() => open("Dashboard")}>
            <ChevronRight />
          </button>
        </h3>
        <div className="dailyBody">
          <div
            className="ring"
            style={{
              background: "conic-gradient(var(--tint,#ff872e) " + goal + "%,#e5ebf4 0)",
            }}
          >
            <b>{goal}%</b>
          </div>
          <div>
            <b>
              {today.length} / {s.goal}
            </b>
            <small>Sessions</small>
          </div>
        </div>
        <div className="metrics">
          <span>
            <Clock3 />
            Focused today
          </span>
          <b>{today.reduce((a, l) => a + l.min, 0)} min</b>
        </div>
        <div className="metrics">
          <span>
            <Target />
            Tasks done
          </span>
          <b>
            {tasks.filter((t) => t.done).length} / {tasks.length}
          </b>
        </div>
      </div>
      <div className="card work">
        <h3>
          My tasks
          <button onClick={() => open("Tasks")}>
            Manage <ChevronRight />
          </button>
        </h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            let name = e.target.topic.value.trim();
            if (!name) return;
            const id = Date.now();
            patch({
              tasks: [{ name, id, done: false }, ...tasks],
              task: name,
              taskId: id,
            });
            e.target.reset();
          }}
        >
          <input
            name="topic"
            placeholder="What do you want to work on?"
            required
            maxLength={75}
          />
          <button aria-label="Add task">
            <Plus />
            Add task
          </button>
        </form>
        <div className="scroll">
          {tasks.length ? (
            tasks.map((t) => (
              <div key={t.id}>
                <button
                  className="box"
                  aria-label={t.done ? "Reopen" : "Complete"}
                  onClick={() =>
                    patch({
                      tasks: tasks.map((x) =>
                        x === t ? { ...t, done: !t.done } : x,
                      ),
                      ...(t.id === s.taskId ? { taskId: null, task: "" } : {}),
                    })
                  }
                >
                  {t.done && <Check />}
                </button>
                <button
                  className="truncate"
                  disabled={t.done}
                  style={{ color: t.id === s.taskId ? "#c95400" : "" }}
                  onClick={() => patch({ task: t.name, taskId: t.id })}
                >
                  {t.name}
                </button>
              </div>
            ))
          ) : (
            <p>Add your first task to link it to a focus session.</p>
          )}
        </div>
      </div>
      <div className="card agenda">
        <h3>
          Schedule
          <button onClick={() => open("Study hub")}>
            <Plus />
            Plan
          </button>
        </h3>
        <div className="scroll">
          {events.length ? (
            events.map((t) => (
              <div key={t.id}>
                <Clock3 />
                {t.time}
                <button
                  className="truncate"
                  disabled={t.done}
                  onClick={() => patch({ task: t.name, taskId: null })}
                >
                  {t.name}
                </button>
              </div>
            ))
          ) : (
            <p>No study sessions planned for today.</p>
          )}
        </div>
        <h3>
          Upcoming exams
          <button aria-label="Add exam" onClick={() => open("Exams")}>
            <Plus />
          </button>
        </h3>
        <div className="scroll">
          {exams.length ? (
            exams.map((t) => (
              <div key={t.id}>
                <GraduationCap />
                <strong className="truncate">{t.name}</strong>
                <small>
                  {t.date === day
                    ? "Today"
                    : (Date.parse(t.date) - Date.parse(day)) / 86400000 +
                      "d left"}
                </small>
              </div>
            ))
          ) : (
            <button onClick={() => open("Exams")}>
              <GraduationCap />
              Schedule an exam
            </button>
          )}
        </div>
      </div>
    </>
  );
}
