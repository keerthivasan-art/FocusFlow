import React, { useState } from "react";
import { ChevronRight, ChevronLeft, Download } from "lucide-react";
function save(data, name, type) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
function report(title, days, total, count) {
  let stream = "0.16 0.22 0.32 rg\n";
  function line(x, y, size, t) {
    stream +=
      "BT /F " + size + " Tf " + x + " " + y + " Td (" + t + ") Tj ET\n";
  }
  line(40, 785, 23, "FocusFlow   /   " + title);
  line(
    40,
    747,
    15,
    total +
      " minutes    |    " +
      count +
      (count === 1 ? " session    |    " : " sessions    |    ") +
      days.filter((d) => d.sum).length +
      (days.filter((d) => d.sum).length === 1 ? " active day" : " active days"),
  );
  line(40, 709, 12, "Day                 Sessions        Minutes");
  days.forEach((d, i) => {
    let y = 685 - i * 20;
    line(40, y, 11, i + 1);
    line(135, y, 11, d.n);
    line(224, y, 11, d.sum);
    stream +=
      "q 1 .5 .13 rg 270 " +
      y +
      " " +
      (270 * d.sum) / Math.max(1, ...days.map((d) => d.sum)) +
      " 8 re f Q\n";
  });
  let pdf = "%PDF-1.4\n",
    offset = [];
  [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Count 1 /Kids [3 0 R] >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Length " + stream.length + " >>\nstream\n" + stream + "endstream",
  ].forEach((obj, i) => {
    offset.push(pdf.length);
    pdf += i + 1 + " 0 obj\n" + obj + "\nendobj\n";
  });
  let start = pdf.length;
  pdf +=
    "xref\n0 6\n0000000000 65535 f \n" +
    offset.map((x) => String(x).padStart(10, "0") + " 00000 n \n").join("") +
    "trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" +
    start +
    "\n%%EOF";
  save(pdf, "FocusFlow-" + title + ".pdf", "application/pdf");
}
export function Dashboard({ s }) {
  const [offset, move] = useState(0),
    [selected, show] = useState(null),
    now = new Date();
  const date = (i) => new Date(now.getFullYear(), now.getMonth() + offset, i);
  const title = date(1).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });
  const days = Array.from(
    {
      length:
        date(32).getDate() === 1
          ? 31
          : new Date(
              now.getFullYear(),
              now.getMonth() + offset + 1,
              0,
            ).getDate(),
    },
    () => ({ sum: 0, n: 0 }),
  );
  let total = 0,
    count = 0;
  for (const l of s.log) {
    let d = new Date(l.at);
    if (d >= date(1) && d < date(days.length + 1)) {
      days[d.getDate() - 1].sum += l.min;
      days[d.getDate() - 1].n++;
      total += l.min;
      count++;
    }
  }
  return (
    <div className="month">
      <div className="flex justify-between items-center">
        <button
          aria-label="Previous month"
          onClick={() => {
            move(offset - 1);
            show(null);
          }}
        >
          <ChevronLeft />
        </button>
        <b>{title}</b>
        <button
          disabled={!offset}
          aria-label="Next month"
          onClick={() => {
            move(offset + 1);
            show(null);
          }}
        >
          <ChevronRight />
        </button>
      </div>
      <p>
        {total} min · {count} {count === 1 ? "session" : "sessions"} ·{" "}
        {days.filter((d) => d.n).length} active{" "}
        {days.filter((d) => d.n).length === 1 ? "day" : "days"}
      </p>
      <div className="heat">
        {"MTWTFSS".split("").map((l, i) => (
          <small key={i}>{l}</small>
        ))}
        {days.map((d, i) => (
          <button
            key={i}
            onClick={() => show(i)}
            aria-pressed={selected === i}
            title={d.sum + " minutes"}
            style={{
              gridColumn: i ? undefined : ((date(1).getDay() + 6) % 7) + 1,
              background: d.sum
                ? "rgba(255,133,34," + Math.min(1, 0.2 + d.sum / 150) + ")"
                : "",
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <p>
        {selected === null
          ? "Select a day to see minutes and sessions."
          : date(selected + 1).toDateString() +
            " · " +
            days[selected].sum +
            " min · " +
            days[selected].n +
            " sessions"}
      </p>
      <button
        className="start w-full"
        onClick={() => report(title, days, total, count)}
      >
        <Download size={17} />
        Download monthly PDF
      </button>
    </div>
  );
}
export function Data({ s, patch, set }) {
  const [msg, say] = useState("");
  async function restore(file) {
    if (!file) return;
    try {
      if (file.size > 5000000) throw Error();
      let { version, data: d } = JSON.parse(await file.text());
      const valid = (n, max) => Number.isInteger(n) && n > 0 && n <= max;
      if (
        version !== 4 ||
        !Array.isArray(d.times) ||
        d.times.length !== 3 ||
        !d.times.every((t) => valid(t, 120)) ||
        !valid(d.goal, 50) ||
        !Array.isArray(d.log) ||
        !d.log.every(
          (l) =>
            valid(l.at, 8640000000000000) &&
            valid(l.min, 120) &&
            typeof l.task === "string" &&
            (l.subject == null || typeof l.subject === "string"),
        ) ||
        ![0, 1, 2].includes(d.theme ?? 0) ||
        !Array.isArray(d.tasks) ||
        !Array.isArray(d.plan) ||
        ![...d.tasks, ...d.plan].every(
          (t) =>
            typeof t.name === "string" &&
            Number.isSafeInteger(t.id) &&
            typeof t.done === "boolean",
        ) ||
        !d.plan.every(
          (t) =>
            typeof t.date === "string" &&
            typeof t.time === "string" &&
            typeof t.exam === "boolean",
        )
      )
        throw Error();
      if (
        !confirm(
          "Replace current study data with this backup and reset the timer?",
        )
      )
        return;
      set({
        times: d.times,
        restored: Date.now(),
        person: typeof d.person === "string" ? d.person.slice(0, 32) : "",
        subject: typeof d.subject === "string" ? d.subject.slice(0, 45) : "",
        weekly: valid(d.weekly, 10080) ? d.weekly : 600,
        cycle: valid(d.cycle, 12) ? d.cycle : 4,
        auto: d.auto === true,
        dark: d.dark === true,
        accent: [1, 2].includes(d.accent) ? d.accent : 0,
        wall:
          typeof d.wall === "string" &&
          d.wall.startsWith("data:image/jpeg;base64,")
            ? d.wall
            : "",
        log: d.log,
        goal: d.goal,
        landscape: d.landscape === true,
        motion: d.motion !== false,
        count: d.log.length,
        tasks: d.tasks,
        plan: d.plan,
        theme: d.theme ?? 0,
        sound: d.sound !== false,
        mode: 0,
        task: "",
        left: d.times[0] * 60,
        end: 0,
      });
      say("Restored. Timer reset.");
    } catch {
      say("Choose a valid FocusFlow JSON backup under 5 MB.");
    }
  }
  return (
    <div className="tools">
      <button
        onClick={async () => {
          try {
            if(window.chrome?.webview){patch({notify:!s.notify});return}if (s.notify) {
              patch({ notify: false });
              return;
            }
            if ((await Notification.requestPermission()) === "granted")
              patch({ notify: true });
            else say("Allow notifications in browser settings.");
          } catch {
            say("Desktop alerts are unavailable here.");
          }
        }}
      >
        Desktop alerts · {s.notify ? "On" : "Off"}
      </button>
      <button
        onClick={() =>
          save(
            JSON.stringify({ version: 4, data: { tasks: [], plan: [], ...s } }),
            "FocusFlow-backup.json",
            "application/json",
          )
        }
      >
        Save backup
      </button>
      <label>
        Restore backup
        <input
          type="file"
          accept=".json"
          hidden
          onChange={(e) => {
            restore(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </label>
      <p role="status">{msg}</p>
    </div>
  );
}
