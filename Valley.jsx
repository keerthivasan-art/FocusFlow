import React from "react";
function landscape() {
  let n = 74;
  const rand = () => (n = (n * 16807) % 2147483647) / 2147483647;
  const layers = [
    "#bb6b88",
    "#915783",
    "#684777",
    "#493769",
    "#30294f",
    "#1b1936",
  ];
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1500 900"
      preserveAspectRatio="none"
    >
      {Array.from({ length: 145 }, (_, i) => (
        <circle
          key={i}
          cx={rand() * 1500}
          cy={rand() * 460}
          r={rand() * 1.35}
          fill="white"
          opacity={rand() * 0.72}
        />
      ))}
      <defs>
        <path
          id="fir"
          d="M0 0L-7 22L-3 21L-12 40L-6 37L-17 59L-9 56L-22 80L22 80L9 56L17 59L6 37L12 40L3 21L7 22Z"
        />
      </defs>
      {layers.map((fill, j) => {
        let path = "M0 920",
          trees = [],
          noise = 0;
        for (let x = 0; x <= 1500; x += 3) {
          noise = noise * 0.91 + rand() * 7 - 3.5;
          const a = Math.abs(x - 750) / 750;
          const y =
            562 +
            j * 55 -
            (208 - j * 11) * a +
            Math.sin(x * 0.012 + j * 3) * 37 +
            Math.cos(x * 0.026 + j) * 14 +
            noise;
          path += " L" + x + " " + Math.round(y);
          if (j >= 3) {
            let h = (0.08 + rand() ** 3 * 0.76) * (j - 2) * (0.17 + a ** 3);
            trees.push(
              <use
                key={x}
                href="#fir"
                transform={
                  "translate(" +
                  x +
                  " " +
                  (y + 8 - h * 80) +
                  ") scale(" +
                  h +
                  ")"
                }
              />,
            );
          }
        }
        return (
          <g key={j} fill={fill}>
            <path d={path + "V930Z"} />
            {trees}
          </g>
        );
      })}
    </svg>
  );
}
export default React.memo(landscape);
