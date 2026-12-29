import React, { useRef, useState, useEffect } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat1,
  FolderPlus,
} from "lucide-react";
import track from "./study.mp3";
export default function Player() {
  const ref = useRef(),
    canvas = useRef(),
    graph = useRef(),
    urls = useRef([]);
  const [list, update] = useState([{ name: "Stillwater", url: track }]),
    [i, index] = useState(0),
    [on, play] = useState(false),
    [shuffle, mix] = useState(false),
    [repeat, loop] = useState(false),
    [error, say] = useState("");
  useEffect(() => {
    ref.current.src = track;
    ref.current.volume = 0.36;
    return () => {
      urls.current.forEach((u) => URL.revokeObjectURL(u));
      graph.current?.ctx.close();
    };
  }, []);
  function start() {
    let a = ref.current;
    try {
      if (!graph.current) {
        const ctx = new AudioContext(),
          an = ctx.createAnalyser();
        an.fftSize = 256;
        ctx.createMediaElementSource(a).connect(an).connect(ctx.destination);
        graph.current = { ctx, an };
      }
      graph.current.ctx.resume();
    } catch {}
    say("");
    a.play().catch((e) => {
      if (e.name !== "AbortError") say("Cannot play file");
    });
  }
  function go(j) {
    const a = ref.current;
    index(j);
    a.src = list[j].url;
    start();
  }
  function step(dir) {
    go(
      (i +
        (shuffle && dir > 0 && list.length > 1
          ? 1 + Math.floor(Math.random() * (list.length - 1))
          : dir) +
        list.length) %
        list.length,
    );
  }
  useEffect(() => {
    let id;
    const data = new Uint8Array(128),
      g = canvas.current.getContext("2d");
    function draw() {
      g.clearRect(0, 0, 240, 38);
      graph.current?.an.getByteFrequencyData(data);
      g.fillStyle = "#f88b36";
      for (let k = 0; k < 60; k++) {
        const h = on ? 3 + data[k] * 0.13 : 3;
        g.fillRect(k * 4, 19 - h / 2, 2, h);
      }
      if (on) id = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(id);
  }, [on]);
  return (
    <div className="player">
      <audio
        ref={ref}
        loop={repeat || list.length === 1}
        onPlay={() => play(true)}
        onPause={() => play(false)}
        onEnded={() => step(1)}
      />
      <button
        aria-label="Previous track"
        disabled={list.length === 1}
        onClick={() => step(-1)}
      >
        <SkipBack />
      </button>
      <button
        className="musicPlay"
        aria-label={on ? "Pause music" : "Play music"}
        onClick={() => (on ? ref.current.pause() : start())}
      >
        {on ? <Pause /> : <Play />}
      </button>
      <button
        aria-label="Next track"
        disabled={list.length === 1}
        onClick={() => step(1)}
      >
        <SkipForward />
      </button>
      <select
        aria-label="Playlist"
        value={i}
        onChange={(e) => go(+e.target.value)}
      >
        {list.map((t, j) => (
          <option key={j} value={j}>
            {t.name}
          </option>
        ))}
      </select>
      <button
        aria-label="Shuffle"
        title="Shuffle"
        aria-pressed={shuffle}
        onClick={() => mix(!shuffle)}
      >
        <Shuffle />
      </button>
      <button
        aria-label="Repeat track"
        title="Repeat track"
        aria-pressed={repeat}
        onClick={() => loop(!repeat)}
      >
        <Repeat1 />
      </button>
      <canvas width="240" height="38" ref={canvas} />
      <label title="Add local audio files" className="cursor-pointer">
        <FolderPlus />
        <input
          type="file"
          multiple
          accept="audio/*"
          hidden
          aria-label="Add music"
          onChange={(e) => {
            const items = Array.from(e.target.files, (f) => ({
              name: f.name,
              url: URL.createObjectURL(f),
            }));
            urls.current.push(...items.map((x) => x.url));
            update((old) => [...old, ...items]);
            e.target.value = "";
          }}
        />
      </label>
      <input
        type="range"
        aria-label="Music volume"
        min="0"
        max="1"
        step=".01"
        defaultValue=".36"
        onChange={(e) => (ref.current.volume = +e.target.value)}
      />
      {error}
    </div>
  );
}
