import React from "react";
import { zipSync, strToU8 } from "fflate";
function exportLog(log, excel) {
  const rows = [
    ["Completed (local)", "Subject", "Task", "Minutes"],
    ...log.map((l) => [
      new Date(l.at).toLocaleString(),
      l.subject || "General",
      l.task,
      l.min,
    ]),
  ];
  const xml = (t) =>
    String(t)
      .replace(/[\x00-\x1f]/g, " ")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  const file = {};
  const put = (path, data) => (file[path] = strToU8(data));
  const ns = "http://schemas.openxmlformats.org/",
    rel = ns + "officeDocument/2006/relationships",
    sheet = ns + "spreadsheetml/2006/main";
  const link = (type, path) =>
    '<Relationships xmlns="' +
    ns +
    'package/2006/relationships"><Relationship Id="rId1" Type="' +
    rel +
    "/" +
    type +
    '" Target="' +
    path +
    '"/></Relationships>';
  put(
    "[Content_Types].xml",
    '<Types xmlns="' +
      ns +
      'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
  );
  put("_rels/.rels", link("officeDocument", "xl/workbook.xml"));
  put("xl/_rels/workbook.xml.rels", link("worksheet", "worksheets/sheet1.xml"));
  put(
    "xl/workbook.xml",
    '<workbook xmlns="' +
      sheet +
      '" xmlns:r="' +
      rel +
      '"><sheets><sheet name="Focus sessions" sheetId="1" r:id="rId1"/></sheets></workbook>',
  );
  put(
    "xl/worksheets/sheet1.xml",
    '<worksheet xmlns="' +
      sheet +
      '"><cols><col min="1" max="3" width="32" customWidth="1"/></cols><sheetData>' +
      rows
        .map(
          (row) =>
            "<row>" +
            row
              .map((v) =>
                typeof v === "number"
                  ? "<c><v>" + v + "</v></c>"
                  : '<c t="inlineStr"><is><t>' + xml(v) + "</t></is></c>",
              )
              .join("") +
            "</row>",
        )
        .join("") +
      "</sheetData></worksheet>",
  );
  const csv =
    "\ufeff" +
    rows
      .map((row) =>
        row
          .map(
            (v) =>
              '"' +
              (/^\s*[=+@-]/.test(v) ? "'" : "") +
              String(v).replaceAll('"', '""') +
              '"',
          )
          .join(","),
      )
      .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([excel ? zipSync(file) : csv]));
  a.download = "FocusFlow-sessions." + (excel ? "xlsx" : "csv");
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
export function Insights({ s, now }) {
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const last = new Date(monday);
  last.setDate(last.getDate() - 7);
  let current = 0,
    previous = 0;
  const groups = new Map();
  for (const l of s.log) {
    if (l.at >= +monday) {
      current += l.min;
      const k = l.subject || "General";
      groups.set(k, (groups.get(k) || 0) + l.min);
    } else if (l.at >= +last) previous += l.min;
  }
  return (
    <div className="week">
      <b>
        This week · {current} / {s.weekly || 600} min
      </b>
      <progress max={s.weekly || 600} value={current} />
      <p>Last week · {previous} min</p>
      {[...groups]
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => (
          <div key={k} className="break-words">
            {k} · {v} min
            <progress max={current} value={v} />
          </div>
        ))}
      <b>Export all sessions</b>
      <div className="tools">
        <button onClick={() => exportLog(s.log, false)}>CSV</button>
        <button onClick={() => exportLog(s.log, true)}>Excel</button>
      </div>
    </div>
  );
}
export function Options({ s, patch }) {
  return (
    <>
      <label>
        Your name
        <input name="person" maxLength="32" defaultValue={s.person || ""} />
      </label>
      <label>
        Subject
        <input
          name="subject"
          maxLength="45"
          defaultValue={s.subject || ""}
          placeholder="General"
        />
      </label>
      <label>
        Weekly goal (min)
        <input
          name="weekly"
          type="number"
          min="1"
          max="10080"
          required
          defaultValue={s.weekly || 600}
        />
      </label>
      <label>
        Sessions before long break
        <input
          name="cycle"
          type="number"
          min="1"
          max="12"
          required
          defaultValue={s.cycle || 4}
        />
      </label>
      <label>
        Automatically start next interval
        <input name="auto" type="checkbox" defaultChecked={s.auto} />
      </label>
      <div className="tools">
        <button type="button" onClick={() => patch({ dark: !s.dark })}>
          {s.dark ? "Light" : "Dark"} mode
        </button>
        {["Orange", "Ocean", "Violet"].map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={(s.accent || 0) === i}
            onClick={() => patch({ accent: i })}
          >
            {name}
          </button>
        ))}
        <label>
          Choose wallpaper
          <input
            hidden
            type="file"
            accept="image/png,image/webp,image/jpeg"
            onChange={async (e) => {
              let f = e.target.files[0];
              if (!f) return;
              try {
                let img = await createImageBitmap(f);
                const c = document.createElement("canvas"),
                  scale = Math.min(1, 1440 / Math.max(img.width, img.height));
                c.width = img.width * scale;
                c.height = img.height * scale;
                c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
                img.close();
                patch({
                  wall: c.toDataURL("image/jpeg", 0.82),
                  landscape: false,
                });
              } catch {
                alert("Choose a readable PNG, JPEG or WebP image.");
              }
            }}
          />
        </label>
        {s.wall && (
          <button type="button" onClick={() => patch({ wall: "" })}>
            Remove wallpaper
          </button>
        )}
      </div>
    </>
  );
}
