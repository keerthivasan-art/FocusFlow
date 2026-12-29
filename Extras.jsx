import React, { useState, useRef, useEffect } from "react";
import {
  Trash2,
  Check,
  Plus,
  CloudRain,
  Waves,
  Trees,
  PictureInPicture2,
  Maximize,
} from "lucide-react";
export function Tasks({ s, patch, open }) {
  const tasks = s.tasks || [],
    [name, type] = useState(s.taskId ? "" : s.task);
  function update(t, fields) {
    patch({
      tasks: tasks.map((x) => (x.id === t.id ? { ...x, ...fields } : x)),
      ...(t.id === s.taskId && fields.done ? { taskId: null, task: "" } : {}),
    });
  }
  return (
    <div className="extra">
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          const t = { name: name.trim(), id: Date.now(), done: false };
          patch({ tasks: [t, ...tasks], taskId: t.id, task: t.name });
          type("");
        }}
      >
        <input
          autoFocus
          required
          maxLength={75}
          placeholder="Add a study task"
          value={name}
          onChange={(e) => type(e.target.value)}
        />
        <button aria-label="Add task">
          <Plus />
        </button>
      </form>
      <p>
        {tasks.filter((t) => !t.done).length} open · Select a task to focus on
        it.
      </p>
      {tasks.map((t) => (
        <div className="flex gap-2 my-2" key={t.id}>
          <button
            aria-label={t.done ? "Reopen" : "Complete"}
            aria-pressed={t.done}
            onClick={() => update(t, { done: !t.done })}
          >
            {t.done ? (
              <Check size={16} />
            ) : (
              <span className="block w-4 h-4 rounded-full border" />
            )}
          </button>
          <button
            disabled={t.done}
            aria-pressed={s.taskId === t.id}
            className="flex-1 min-w-0 text-left break-words disabled:line-through"
            onClick={() => {
              patch({ task: t.name, taskId: t.id });
              open("");
            }}
          >
            {t.name}
            <small className="block">
              {s.log.filter((l) => l.id === t.id).length} sessions
            </small>
          </button>
          <button
            aria-label="Delete task"
            onClick={() =>
              patch({
                tasks: tasks.filter((x) => x !== t),
                ...(t.id === s.taskId ? { taskId: null, task: "" } : {}),
              })
            }
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
export function Week({ s, now }) {
  const days = Array.from({ length: 7 }, (_, i) => {
    let d = new Date(now);
    d.setDate(d.getDate() - 6 + i);
    let entries = s.log.filter(
      (l) => new Date(l.at).toDateString() === d.toDateString(),
    );
    return {
      date: d.toLocaleDateString("en", { weekday: "short" }),
      minutes: entries.reduce((n, l) => l.min + n, 0),
    };
  });
  const peak = Math.max(1, ...days.map((d) => d.minutes));
  return (
    <div className="week">
      <b>Last 7 days · {days.reduce((n, d) => n + d.minutes, 0)} min</b>
      <div className="flex items-end mt-4">
        {days.map((d) => (
          <div key={d.date} className="flex-1 text-center text-xs">
            {d.minutes}
            <div style={{ height: 4 + (68 * d.minutes) / peak }} />
            {d.date}
          </div>
        ))}
      </div>
    </div>
  );
}
function sound(kind, level) {
  const c = new AudioContext(),
    gain = c.createGain(),
    filter = c.createBiquadFilter(),
    source = c.createBufferSource();
  gain.gain.value = level * 0.32;
  const buf = c.createBuffer(1, c.sampleRate * 8, c.sampleRate),
    data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  source.buffer = buf;
  source.loop = true;
  filter.type = "lowpass";
  filter.frequency.value = [3300, 570, 1100][kind];
  source.connect(filter).connect(gain).connect(c.destination);
  const wind = c.createOscillator(),
    depth = c.createGain();
  wind.frequency.value = [0.19, 0.105, 0.073][kind];
  depth.gain.value = [280, 470, 760][kind];
  wind.connect(depth).connect(filter.frequency);
  wind.start();
  source.start();
  c.resume();
  return { c, gain };
}
export function Ambience({ show }) {
  const engine = useRef(),
    [kind, choose] = useState(-1),
    [vol, volume] = useState(0.3);
  useEffect(
    () => () => {
      engine.current?.c.close();
    },
    [],
  );
  if (!show) return null;
  return (
    <div className="extra">
      <p>Mix a background sound with Stillwater or listen on its own.</p>
      {["Rain", "Ocean", "Forest wind"].map((label, i) => {
        const Icon = [CloudRain, Waves, Trees][i];
        return (
          <button
            key={i}
            className="flex items-center gap-3 w-full my-2"
            aria-pressed={kind === i}
            onClick={() => {
              engine.current?.c.close();
              engine.current = null;
              if (kind === i) choose(-1);
              else {
                engine.current = sound(i, vol);
                choose(i);
              }
            }}
          >
            <Icon size={18} />
            {label}
            {kind === i && <span className="ml-auto">Playing · Stop</span>}
          </button>
        );
      })}
      <p>Ambient volume · {Math.round(vol * 100)}%</p>
      <input
        type="range"
        aria-label="Ambient volume"
        min="0"
        max="1"
        step=".01"
        value={vol}
        onChange={(e) => {
          let v = +e.target.value;
          volume(v);
          if (engine.current) engine.current.gain.gain.value = v * 0.32;
        }}
      />
    </div>
  );
}
export function Display({ time, task, mode, running, toggle, say }) {
  const ref = useRef(),
    action = useRef();
  action.current = toggle;
  function refresh() {
    const w = ref.current;
    if (!w || w.closed) return;
    w.document.querySelector("b").textContent = time;
    w.document.querySelector("p").textContent = task || mode;
    w.document.querySelector("button").textContent = running
      ? "Pause"
      : "Start";
  }
  useEffect(refresh, [time, task, mode, running]);
  useEffect(() => () => ref.current?.close(), []);
  async function mini() {
    if(window.chrome?.webview && location.hostname==="focusflow.example"){document.body.classList.toggle("mini");window.chrome.webview.postMessage("mini");return}
    if (ref.current && !ref.current.closed) {
      ref.current.focus();
      return;
    }
    let w;
    try {
      w = await window.documentPictureInPicture.requestWindow({
        width: 310,
        height: 215,
      });
    } catch {
      w = window.open("", "_blank", "popup,width=310,height=215");
    }
    if (!w) {
      say("Allow pop-ups to open the mini timer.");
      return;
    }
    ref.current = w;
    w.document.title = "FocusFlow";
    w.document.body.innerHTML =
      "<style>body{background:linear-gradient(120deg,#403057,#171631);color:white;text-align:center;font:15px system-ui}p{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}b{font-size:54px;display:block}button{background:#ffe3c8;border:none;border-radius:28px;padding:10px 32px;margin:12px;cursor:pointer}</style><p></p><b></b><button></button>";
    w.document.querySelector("button").onclick = () => action.current();
    refresh();
  }
  return (
    <>
      <button
        className="round"
        title="Mini timer"
        aria-label="Mini timer"
        onClick={mini}
      >
        <PictureInPicture2 size={19} />
      </button>
      <button
        className="round"
        title="Fullscreen"
        aria-label="Fullscreen"
        onClick={async () => {
          try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else await document.documentElement.requestFullscreen();
          } catch {
            say("Fullscreen unavailable in this browser.");
          }
        }}
      >
        <Maximize size={18} />
      </button>
    </>
  );
}
