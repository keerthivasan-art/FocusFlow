import React, { useEffect, useRef, useState } from "react";
import * as T from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import Valley from "./Valley";
function Scene({ motion, theme }) {
  const ref = useRef(),
    [fallback, fail] = useState(false),
    active = useRef(motion);
  active.current = motion;
  useEffect(() => {
    let renderer;
    try {
      renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      fail(true);
      return;
    }
    const host = ref.current,
      world = new T.Scene(),
      cam = new T.PerspectiveCamera(54, 1, 0.1, 450);
    host.appendChild(renderer.domElement);
    let seed = 17;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    function mesh(geo, mat, x, y, z) {
      const obj = new T.Mesh(geo, mat);
      obj.position.set(x, y, z);
      world.add(obj);
      return obj;
    }
    const sky = document.createElement("canvas");
    sky.width = 4096;
    sky.height = 1536;
    const g = sky.getContext("2d"),
      grad = g.createLinearGradient(0, 0, 0, 1230);
    [
      ["#0c1138", "#25235c", "#5c4181", "#c97599", "#ffba85"],
      ["#34183e", "#8a3657", "#ed7856", "#ffad66", "#fff5aa"],
      ["#030f27", "#063964", "#1886a0", "#72c5d0", "#d4effa"],
    ][theme].forEach((c, i) => grad.addColorStop(i / 4, c));
    g.fillStyle = grad;
    g.fillRect(0, 0, 4096, 1536);
    for (let i = 0; i < 2500; i++) {
      g.fillStyle = "rgba(255,255,255," + random() * 0.8 + ")";
      g.beginPath();
      g.arc(random() * 4096, random() * 950, random() * 1.65, 0, 7);
      g.fill();
    }
    const glow = g.createRadialGradient(2730, 573, 60, 2730, 573, 430);
    glow.addColorStop(0, "#ffc4a999");
    glow.addColorStop(1, "#fcaaff00");
    g.fillStyle = glow;
    g.fillRect(0, 0, 4096, 1536);
    g.fillStyle = "#fff2d9";
    g.beginPath();
    g.arc(2730, 573, 67, 0, 7);
    g.fill();
    const tex = new T.CanvasTexture(sky);
    tex.colorSpace = T.SRGBColorSpace;
    mesh(
      new T.PlaneGeometry(420, 157.5),
      new T.MeshBasicMaterial({ map: tex, fog: false }),
      0,
      44,
      -124,
    );
    world.fog = new T.FogExp2([0xd4829d, 0xfab277, 0x90d3e1][theme], 0.011);
    world.add(new T.HemisphereLight(0xffdcff, 0x625081, 1.6));
    const sun = new T.DirectionalLight(0xffbc96, 2.2);
    sun.position.set(6, 4, -3);
    world.add(sun);
    const fir = new T.ConeGeometry(1, 1, 7),
      batch = new T.InstancedMesh(
        fir,
        new T.MeshLambertMaterial({ flatShading: true }),
        5500,
      );
    let count = 0;
    function tree(x, y, z, h) {
      for (let k = 0; k < 3; k++) {
        const w = h * (0.21 - 0.042 * k);
        batch.setMatrixAt(
          count++,
          new T.Matrix4()
            .makeScale(w, h * 0.65, w)
            .setPosition(x, y + h * (0.28 + 0.23 * k), z),
        );
      }
    }
    const colors =
      theme === 1
        ? [0xb55c39, 0xad442c, 0x9c3f2b, 0x743033, 0x492132, 0x31182c]
        : theme === 2
          ? [0xeafaff, 0x9edaff, 0x4e87aa, 0x2b5576, 0x0d3555, 0x06152c]
          : [0x624881, 0x493767, 0x302752, 0x201d42, 0x111532, 0x0d112a];
    colors.forEach((color, j) => {
      const z = [-83, -61, -43, -27, -14, 0][j],
        dist = 18 - z;
      const geo = new T.PlaneGeometry(dist * 3, dist * 0.36, 120, 12);
      geo.rotateX(-Math.PI / 2);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        let x = p.getX(i),
          d = p.getZ(i),
          u = x / dist;
        let ridge =
          0.065 +
          Math.abs(u) * 0.28 +
          0.044 * Math.sin(u * 19 + j * 4) +
          0.025 * Math.sin(u * 38 + j) +
          random() * 0.038;
        if (theme === 1)
          ridge = 0.12 + Math.abs(u) * 0.13 + 0.085 * Math.sin(u * 9 + j * 1.8);
        if (theme === 2) ridge += Math.abs(Math.sin(u * 18 + j)) * 0.13;
        if (j > 1)
          ridge = Math.min(
            ridge,
            (Math.abs(u) - (0.1 + j * 0.091)) * 0.87 + 0.035 * Math.sin(u * 16),
          );
        const h = dist * (ridge - Math.abs(d / dist) * 1.83) - 0.25;
        p.setY(i, h);
        if (
          theme !== 1 &&
          j >= 2 &&
          h > -0.3 &&
          Math.abs(u) < 1.27 &&
          random() < 0.62 &&
          count < 5496
        ) {
          const n = count;
          tree(
            x,
            h - 0.45,
            z + d,
            ((0.045 + random() ** 3 * 0.18) * dist * (j - 1)) / 4 + 0.5,
          );
          for (let b = n; b < count; b++)
            batch.setColorAt(
              b,
              new T.Color(color).multiplyScalar(0.54 + random() * 0.27),
            );
        }
      }
      geo.computeVertexNormals();
      mesh(
        geo,
        new T.MeshLambertMaterial({ color, flatShading: true }),
        0,
        0,
        z,
      );
    });
    batch.count = count;
    world.add(batch);
    const lake = new Reflector(new T.PlaneGeometry(350, 300), {
      textureWidth: 1024,
      textureHeight: 512,
      color: [0x8c88ae, 0xdf8660, 0x65b7d4][theme],
    });
    lake.rotation.x = -Math.PI / 2;
    world.add(lake);
    const mat = lake.material;
    mat.uniforms.clock = { value: 0 };
    mat.fragmentShader =
      "uniform float clock;\n" +
      mat.fragmentShader.replace(
        "texture2DProj( tDiffuse, vUv )",
        `texture2D( tDiffuse, vUv.xy/vUv.w + vec2(0.,.003*sin(vUv.y*175.+clock)+.002*sin(vUv.x*8.+vUv.y*91.-clock*1.5)) )`,
      );
    const dust = new T.BufferGeometry(),
      points = [];
    for (let i = 0; i < 160; i++)
      points.push(random() * 46 - 23, random() * 9, random() * 22 - 12);
    dust.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    const lights = new T.Points(
      dust,
      new T.PointsMaterial({
        size: 0.066,
        color: 0xffdfa1,
        transparent: true,
        opacity: 0.82,
      }),
    );
    world.add(lights);
    let id,
      previous = -100,
      t = 0,
      dirty = true,
      target = 0,
      x = 0;
    function resize() {
      let w = host.clientWidth,
        h = host.clientHeight;
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(1.5, devicePixelRatio));
      renderer.setSize(w, h);
      dirty = true;
    }
    function move(e) {
      target = (e.clientX / innerWidth - 0.5) * 1.6;
    }
    const obs = new ResizeObserver(resize);
    obs.observe(host);
    resize();
    function frame(ts) {
      id = requestAnimationFrame(frame);
      if (!dirty && (!active.current || ts - previous < 40)) return;
      t += Math.min(0.07, (ts - previous) / 1000);
      previous = ts;
      dirty = false;
      x += (target - x) * 0.035;
      cam.position.set(
        x + Math.sin(t * 0.23) * 0.85,
        4.2 + Math.sin(t * 0.34) * 0.24,
        18 + Math.sin(t * 0.18) * 0.62,
      );
      cam.lookAt(0, 8, -42);
      lights.rotation.y = t * 0.033;
      lights.position.y = Math.sin(t * 0.6) * 0.55;
      mat.uniforms.clock.value = t;
      renderer.render(world, cam);
    }
    frame(0);
    window.addEventListener("pointermove", move);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(id);
      window.removeEventListener("pointermove", move);
      world.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      lake.dispose();
      batch.dispose();
      tex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return fallback ? (
    <div
      className="absolute inset-0"
      style={{
        filter: ["none", "hue-rotate(62deg)", "hue-rotate(-70deg)"][theme],
      }}
    >
      <Valley />
    </div>
  ) : (
    <div className="absolute inset-0" ref={ref} />
  );
}
export default React.memo(Scene);
