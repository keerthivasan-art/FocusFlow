import { Insights, Options } from "./Phase5";
import { createPortal } from "react-dom";
import Wide from "./Wide";
import { Timer, Bell, BellOff } from "lucide-react";
import { Data, Dashboard } from "./Progress";
import { Study, Rewards } from "./Study";
import { CalendarDays } from "lucide-react";
import { Tasks, Week, Ambience, Display } from "./Extras";
import { ListChecks, Headphones } from "lucide-react";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Waves,
  Settings2,
  Play,
  Pause,
  RotateCcw,
  ChartNoAxesColumn,
  SkipForward,
  X,
  Volume2,
  VolumeX,
  PencilLine,
  Sunset,
  Check,
} from "lucide-react";
import Player from "./Player";
import { Orbit, CirclePause } from "lucide-react";
import Scene from "./Scene";
import "@fontsource-variable/manrope";
import "./style.css";
const labels = ["Focus", "Short break", "Long break"],
  key = "focusflow-v1";
const day = (t) => new Date(t).toDateString();
const fresh = {
  times: [25, 5, 15],
  mode: 0,
  left: 1500,
  end: 0,
  task: "",
  count: 0,
  sound: true,
  log: [],
  goal: 4,
};
function load() {
  try {
    return JSON.parse(localStorage.getItem(key)) || fresh;
  } catch {
    return fresh;
  }
}
let audio;
function unlock() {
  try {
    audio ??= new AudioContext();
    audio.resume();
  } catch {}
}
function chime() {
  if (!audio) return;
  const osc = audio.createOscillator(),
    gain = audio.createGain();
  osc.frequency.value = 660;
  gain.gain.value = 0.14;
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 1.6);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + 1.6);
}
function App() {
  const [holder] = useState(() => {
    const el = document.createElement("div");
    el.style.display = "contents";
    return el;
  });
  const [wide, size] = useState(() => innerWidth >= 720);
  useEffect(() => {
    const fn = () => size(innerWidth >= 720);
    addEventListener("resize", fn);
    return () => removeEventListener("resize", fn);
  }, []);
  const [s, set] = useState(load),
    [now, tick] = useState(Date.now),
    [panel, open] = useState(""),
    [msg, say] = useState(""),
    [offline, warn] = useState(false);
  const remaining = s.end
    ? Math.max(0, Math.ceil((s.end - now) / 1000))
    : s.left;
  const time = [Math.floor(remaining / 60), remaining % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
  React.useLayoutEffect(() => {
    document
      .getElementById(wide ? "dockPlayer" : "smallPlayer")
      .appendChild(holder);
  }, [wide]);
  const today = s.log.filter((l) => day(l.at) === day(now));
  const patch = (x) => set((old) => ({ ...old, ...x }));
  function select(mode, extra = {}) {
    patch({ mode, end: 0, left: s.times[mode] * 60, ...extra });
    say("");
  }
  function toggle() {
    if (s.sound) unlock();
    const t = Date.now();
    tick(t);
    say("");
    if (s.end) {
      if (s.end > t) patch({ end: 0, left: Math.ceil((s.end - t) / 1000) });
    } else patch({ end: t + s.left * 1000 });
  }
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(s));
      warn(false);
    } catch {
      warn(true);
    }
  }, [s]);
  useEffect(() => {
    const id = setInterval(() => tick(Date.now()), 300);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    document.title = time + " · " + labels[s.mode] + " | FocusFlow";
    if (s.end && remaining === 0) {
      const count = s.count + 1;
      const next = count % (s.cycle || 4) ? 1 : 2;
      const startTime=Date.now();tick(startTime);const auto = (mode) => (s.auto ? startTime + s.times[mode] * 60000 : 0);
      if(s.notify)window.chrome?.webview?.postMessage(s.mode ? "breakDone" : "focusDone");
      if (s.mode === 0)
        select(next, {
          end: auto(next),
          count,
          log: [
            {
              at: s.end,
              min: s.times[0],
              task: s.task,
              subject: s.subject?.trim() || "General",
              id: s.taskId,
            },
            ...s.log,
          ],
        });
      else select(0, { end: auto(0) });
      say(
        s.auto?(s.mode?"Focus started.":"Break started."):s.mode
          ? "Break complete. Ready to focus?"
          : "Session complete. Take a break.",
      );
      if (s.sound) chime();
      if (s.notify && !window.chrome?.webview)
        try {
          new Notification("FocusFlow", {
            body: s.mode
              ? "Break finished"
              : "Focus complete. Time for a break.",
          });
        } catch {}
    }
  }, [remaining, s.end, s.mode]);
  useEffect(() => {
    function handle(e) {
      if (e.key === "Escape") open("");
      if (e.code === "Space" && !panel && e.target === document.body) {
        e.preventDefault();
        toggle();
      }
    }
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  });
  function icon(I, title, fn) {
    return (
      <button
        type="button"
        aria-label={title}
        title={title}
        onClick={fn}
        className="round"
      >
        <I size={20} />
      </button>
    );
  }
  useEffect(() => {
    const w = window.chrome?.webview;
    if (!w) return;
    const handler = (e) => {
      if (e.data === "toggle") toggle();
      if (e.data === "reset") select(s.mode);
      if (e.data === "compact") document.body.classList.toggle("mini");
    };
    w.addEventListener("message", handler);
    return () => w.removeEventListener("message", handler);
  });
  const value = remaining / Math.max(3600, s.times[s.mode] * 60),
    angle = 2 * Math.PI * value;
  function preset(n) {
    if (s.end && !confirm("Stop the current timer and change duration?"))
      return;
    const times = [...s.times];
    times[s.mode] = n;
    patch({ times, left: n * 60, end: 0 });
    say("");
  }
  return (
    <main className={s.dark ? "night" : ""} data-tone={s.accent || 0}>
      {s.landscape && (
        <Scene
          key={s.theme || 0}
          theme={s.theme || 0}
          motion={s.motion ?? true}
        />
      )}
      <div className="layout">
        {wide ? (
          <Wide
            {...{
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
            }}
            chimeToggle={() => {
              unlock();
              if (!s.sound) chime();
              patch({ sound: !s.sound });
            }}
          />
        ) : (
          <article>
            <header>
              <h1>Timer</h1>
              <div className="flex gap-3">
                {icon(RotateCcw, "Reset", () => select(s.mode))}
                {icon(Settings2, "Settings", () => open("Settings"))}
              </div>
            </header>
            <div className="dial">
              <svg viewBox="0 0 260 260">
                {Array.from({ length: 60 }, (_, i) => (
                  <line
                    key={i}
                    transform={"rotate(" + 6 * i + " 130 130)"}
                    x1="130"
                    x2="130"
                    y1="46"
                    y2={i % 5 ? 51 : 55}
                    stroke={i % 5 ? "#8598b0" : "#31425b"}
                    strokeWidth={i % 5 ? 1.7 : 2.4}
                    strokeLinecap="round"
                  />
                ))}
                <circle
                  cx="130"
                  cy="130"
                  r="100"
                  stroke="#ff8c32"
                  strokeWidth="11"
                  strokeLinecap="round"
                  transform="rotate(-90 130 130)"
                  fill="none"
                  pathLength="1"
                  strokeDasharray={Math.min(1, value) + " 1"}
                />
                <g
                  transform={
                    "translate(" +
                    (130 + 100 * Math.sin(angle)) +
                    " " +
                    (130 - 100 * Math.cos(angle)) +
                    ")"
                  }
                  style={{ filter: "drop-shadow(2px 4px 4px #8296ae88)" }}
                >
                  <circle r="13" fill="#e9eff7" />
                  <circle r="5" fill="#ff892a" />
                </g>
                {[
                  [130, 68, "00"],
                  [193, 134, "15"],
                  [130, 198, "30"],
                  [67, 134, "45"],
                ].map(([x, y, n]) => (
                  <text
                    key={n}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    fill="#7387a4"
                    fontSize="11"
                  >
                    {n}
                  </text>
                ))}
              </svg>
              <div className="read">
                <b
                  role="timer"
                  style={{ fontSize: time.length > 5 ? "11cqw" : undefined }}
                >
                  {time}
                </b>
                <small>minutes</small>
              </div>
            </div>
            <div className="mode">
              <select
                aria-label="Timer mode"
                value={s.mode}
                onChange={(e) => {
                  if (!s.end || confirm("Reset and switch mode?"))
                    select(+e.target.value);
                }}
              >
                {labels.map((l, i) => (
                  <option key={l} value={i}>
                    {l}
                  </option>
                ))}
              </select>
              <span>
                {s.end
                  ? "Ends at "
                  : remaining === s.times[s.mode] * 60
                    ? "Until "
                    : "Paused"}
                {s.end || remaining === s.times[s.mode] * 60
                  ? new Date(
                      s.end || now + remaining * 1000,
                    ).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })
                  : ""}
              </span>
            </div>
            <div className="presets">
              {[5, 15, 25, 45].map((n) => (
                <button
                  key={n}
                  aria-pressed={s.times[s.mode] === n}
                  onClick={() => preset(n)}
                >
                  {n}
                  <small>min</small>
                </button>
              ))}
            </div>
            <div className="sound">
              <button onClick={() => open("Audio")}>
                <b>Soft chime</b>
                <small>
                  {s.sound ? "Sound when time is up" : "Timer sound off"}
                </small>
              </button>
              {icon(s.sound ? Bell : BellOff, "Toggle chime", () => {
                unlock();
                if (!s.sound) chime();
                patch({ sound: !s.sound });
              })}
            </div>
            <button className="start w-full" onClick={toggle}>
              {s.end
                ? "Pause"
                : remaining < s.times[s.mode] * 60
                  ? "Resume"
                  : "Start"}
            </button>
            {(offline || msg || s.task) && (
              <p className="notice" role="status">
                {offline ? "Storage unavailable" : msg || s.task}
              </p>
            )}
            <nav>
              {[
                [ListChecks, "Tasks"],
                [ChartNoAxesColumn, "Dashboard"],
                [Timer, "Timer"],
                [CalendarDays, "Study hub"],
                [Headphones, "Audio"],
              ].map(([I, n]) => (
                <button
                  title={n}
                  aria-label={n}
                  aria-pressed={(panel || "Timer") === n}
                  key={n}
                  onClick={() => open(n === "Timer" ? "" : n)}
                >
                  <I size={23} />
                </button>
              ))}
            </nav>
          </article>
        )}
        <footer className="desktop">
          <div id="dockPlayer" style={{ display: "contents" }} />
          {createPortal(<Player />, holder)}
          <button onClick={() => open("Audio")}>
            <Headphones size={19} />
            Ambient sounds
          </button>
        </footer>
      </div>
      {
        <div style={{ display: panel ? "contents" : "none" }}>
          <dialog
            data-panel={panel}
            ref={(el) => {
              if (el) {
                if (panel && !el.open) el.showModal();
                if (!panel && el.open) el.close();
              }
            }}
            onCancel={() => open("")}
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-2xl font-bold">{panel}</h2>
              {icon(X, "Close", () => open(""))}
            </div>
            <div hidden={panel !== "Audio"}>
              <div id="smallPlayer" style={{ display: "contents" }} />
              <Ambience show={panel === "Audio"} />
            </div>
            {!panel || panel === "Audio" ? null : panel === "Study hub" ||
              panel === "Scenes" ||
              panel === "Exams" ? (
              <Study
                first={panel === "Scenes" ? 2 : panel === "Exams" ? 1 : 0}
                {...{ s, patch, open, now }}
              />
            ) : panel === "Tasks" ? (
              <>
                <input
                  placeholder="Current task"
                  maxLength={75}
                  value={s.task}
                  onChange={(e) =>
                    patch({ task: e.target.value, taskId: null })
                  }
                />
                <Tasks {...{ s, patch, open }} />
              </>
            ) : panel === "Settings" ? (
              <>
                <div className="tools">
                  <Display
                    time={time}
                    task={s.task}
                    running={!!s.end}
                    mode={labels[s.mode]}
                    toggle={toggle}
                    say={say}
                  />
                  <button
                    onClick={() => {
                      select(s.mode ? 0 : 1);
                      open("");
                    }}
                  >
                    Skip interval
                  </button>
                  <button onClick={() => patch({ landscape: !s.landscape })}>
                    3D backdrop · {s.landscape ? "On" : "Off"}
                  </button>
                  <button
                    onClick={() => patch({ motion: !(s.motion ?? true) })}
                  >
                    Motion · {(s.motion ?? true) ? "On" : "Off"}
                  </button>
                </div>
                <Data {...{ s, patch, set }} />
                <form
                  key={s.times.join()+":"+s.restored}
                  onSubmit={(e) => {
                    e.preventDefault();
                    let f = new FormData(e.target),
                      times = labels.map((l) => Number(f.get(l)));
                    if (times[s.mode] !== s.times[s.mode]) {
                      if (
                        s.end &&
                        !confirm("Reset the current timer to the new length?")
                      )
                        return;
                      patch({ end: 0, left: times[s.mode] * 60 });
                    }
                    patch({
                      times,
                      person: f.get("person").trim(),
                      subject: f.get("subject").trim(),
                      cycle: +f.get("cycle"),
                      weekly: +f.get("weekly"),
                      auto: f.has("auto"),
                      goal: Number(f.get("goal")),
                    });
                    open("");
                  }}
                >
                  <Options {...{ s, patch }} />
                  {[...labels, "goal"].map((l, i) => (
                    <label
                      key={l}
                      className="flex justify-between items-center my-3"
                    >
                      {i === 3 ? "Daily goal" : l + " (min)"}
                      <input
                        type="number"
                        required
                        min="1"
                        max={i === 3 ? 50 : 120}
                        name={l}
                        defaultValue={i === 3 ? s.goal : s.times[i]}
                      />
                    </label>
                  ))}
                  <p className="text-sm my-5">
                    The cycle length determines when a long break is due.
                    Changing the current duration resets its timer.
                  </p>
                  <button className="start w-full">
                    <Check size={18} />
                    Save settings
                  </button>
                </form>
              </>
            ) : (
              <>
                <div className="reportgrid">
                  <Dashboard {...{ s }} />
                  <div>
                    <h3 className="text-xl font-bold">
                      Today · {today.reduce((a, l) => a + l.min, 0)} minutes
                      focused
                    </h3>
                    <p className="mb-4">
                      {today.length} of {s.goal} sessions completed
                    </p>
                    <Insights s={s} now={now} />
                    <Week s={s} now={now} />
                    <Rewards s={s} now={now} />
                    {today.map((l) => (
                      <div
                        key={l.at}
                        className="border-t border-white/20 py-3 break-words"
                      >
                        {l.subject || "General"} · {l.task || "Focus"} · {l.min}{" "}
                        min <small>{new Date(l.at).toLocaleTimeString()}</small>
                      </div>
                    ))}
                    {!today.length && (
                      <p>Finish a focus session to see it here.</p>
                    )}
                  </div>
                </div>
              </>
            )}
          </dialog>
        </div>
      }
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
