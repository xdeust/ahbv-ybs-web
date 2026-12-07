"use client";

import { useEffect, useRef, useState } from "react";

const WORDS = ["VERİ", "YAZILIM", "ANALİTİK", "YÖNETİM", "SİSTEM", "TEKNOLOJİ"];
const CODE_SNIPPETS = [
  "using System;",
  "int puan = 0;",
  "int toplam = 2 + 3;",
  'string ad = "Gamze";',
  "puan = puan + 1;",
  "Console.WriteLine(6);",
  "0101010",
];

type OrientationAPI = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

type PageFragment =
  | { value: string; source: Range }
  | { value: HTMLImageElement; source: Element };

type PageGroup = { anchor: Element; fragments: PageFragment[] };

type FallingItem = {
  value: string | HTMLImageElement;
  source?: PageFragment["source"];
  x: number;
  y: number;
};

function getPageContent(page: HTMLElement) {
  const groups = new Map<Element, PageFragment[]>();
  const headline = page.querySelector("h1");
  const tagline = page.querySelector("[data-laptop-tagline]");
  function append(anchor: Element, fragment: PageFragment) {
    const fragments = groups.get(anchor) ?? [];
    fragments.push(fragment);
    groups.set(anchor, fragments);
  }

  const appendText = (node: Text, anchor: Element) => {
    let offset = 0;
    for (const letter of node.data) {
      if (letter.trim()) {
        const source = document.createRange();
        source.setStart(node, offset);
        source.setEnd(node, offset + letter.length);
        append(anchor, { value: letter, source });
      }
      offset += letter.length;
    }
  };
  for (const anchor of [headline, tagline]) {
    if (!anchor) continue;
    const text = document.createTreeWalker(anchor, NodeFilter.SHOW_TEXT);
    for (let node = text.nextNode(); node; node = text.nextNode()) {
      appendText(node as Text, anchor);
    }
  }

  const walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode(node) {
      if (node === headline || node === tagline) return NodeFilter.FILTER_REJECT;
      if (node instanceof Element && node.matches("[data-animation-controls], script, style, canvas")) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const element = node instanceof Element ? node : node.parentElement;
    const anchor = element?.closest(".home-playground-hero") && tagline
      ? tagline
      : element?.closest("h2, h3, p, a, button, section") ?? page;
    if (node instanceof Text) {
      appendText(node, anchor);
    } else if (node instanceof HTMLImageElement && node.complete && node.naturalWidth) {
      append(anchor, { value: node, source: node });
    } else if (node instanceof SVGSVGElement) {
      const icon = node.cloneNode(true) as SVGSVGElement;
      icon.setAttribute("color", "#592477");
      const image = new Image();
      image.src = "data:image/svg+xml," + encodeURIComponent(new XMLSerializer().serializeToString(icon));
      append(anchor, { value: image, source: node });
    }
  }
  return Array.from(groups, ([anchor, fragments]): PageGroup => ({ anchor, fragments }));
}

const eyes = {
  open: ["010", "111", "010"],
  blink: ["000", "111", "000"],
  happy: ["010", "101", "000"],
  amazed: ["111", "101", "111"],
  star: ["101", "010", "101"],
  focused: ["110", "011", "010"],
  heart: ["101", "111", "010"],
};
const mouths = {
  smile: ["10001", "01110"],
  grin: ["11111", "01110"],
  round: ["01110", "01010", "01110"],
  flat: ["00000", "01110"],
};
type Face = [keyof typeof eyes, keyof typeof eyes, keyof typeof mouths];
const logoFaces: Record<string, Face> = {
  "/vscode.ico": ["blink", "open", "smile"],
  "/visual-studio-2026.webp": ["focused", "focused", "grin"],
  "/excel.png": ["open", "focused", "flat"],
  "/openai.svg": ["amazed", "amazed", "round"],
  "/claude.svg": ["heart", "heart", "smile"],
  "/gemini.svg": ["star", "star", "grin"],
};

const startingLetterSpeed = 0.085; // Viewport heights per second.
const stages = Array.from({ length: 21 }, (_, level) => ({
  score: level === 0 ? 6 : level * 10,
  interval: 1050 - level * 31,
  batch: 2 + Math.floor(level / 8),
  smoke: Math.min(level, 8),
  flame: level < 5 ? 0 : Math.min(7, 1 + Math.floor((level - 5) / 2)),
  flameLength: Math.max(0, level - 5) * 2,
  flameTip: `hsl(${10 + level * 2} 92% ${48 + level}%)`,
}));

function drawRetroPC(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, pulse: number, face: Face, now: number, compiled: boolean, stage: typeof stages[number]) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);
  function rect(color: string, left: number, top: number, width: number, height: number) {
    ctx.fillStyle = color;
    ctx.fillRect(left, top, width, height);
  }

  for (let puff = 0; puff < stage.smoke; puff++) {
    const progress = (now / 2400 + puff / stage.smoke) % 1;
    const drift = Math.sin(progress * 5 + puff) * 3;
    const size = 3 + Math.round(progress * 5);
    rect(`rgba(87,78,88,${0.7 * (1 - progress)})`, 18 + drift, -51 - progress * 32, size, size);
  }
  for (let flame = 0; flame < stage.flame; flame++) {
    const left = 3 + flame * 3;
    const length = 6 + stage.flameLength + Math.round((1 + Math.sin(now / 160 + flame * 2)) * (2 + stage.flame));
    rect(stage.flameTip, left, -50 - length, 4, length);
    rect("#ffc048", left + 1, -50 - length / 2, 2, length / 2);
  }

  for (const side of [-1, 1]) {
    for (let jet = 0; jet < stage.flame; jet++) {
      const phase = now / 230 + jet * 1.7 + side;
      const reach = 4 + stage.flame * 2 + jet * 2 + stage.flameLength / 2;
      const rise = 6 + stage.flame * 3 + jet * 3 + stage.flameLength + Math.round(Math.sin(phase) * 3);
      if (jet === stage.flame - 1) {
        const puffCount = 2 + Math.ceil(stage.flame / 2);
        for (let puff = 0; puff < puffCount; puff++) {
          const age = (now / 2000 + puff / puffCount) % 1;
          const size = 3 + Math.round(stage.flame / 3 + age * (3 + stage.flame));
          const x = side * (26 + reach + age * 8) + Math.sin(phase / 3 + puff) * 2;
          const y = -28 - jet * 2 - rise - age * (18 + stage.flame * 4);
          rect(`rgba(65,61,71,${0.9 * (1 - age)})`, Math.round(x - size / 2), Math.round(y - size), size, size);
        }
      }
      for (let step = 0; step < 6; step++) {
        const t = step / 5;
        const x = side * (26 + Math.round(reach * t));
        const y = -28 - jet * 2 - Math.round(rise * t * t);
        const size = Math.round(3 + (1 - t) * (4 + stage.flame));
        rect(step < 3 ? "#ffaf24" : stage.flameTip, x - size / 2, y, size, size);
        if (step < 3) rect("#fff093", x - 2, y + 2, 4, 4);
      }
    }
  }

  // Stepped plastic casing and recessed phosphor screen.
  rect("#554d43", -29, -49, 58, 39);
  rect("#554d43", -26, -52, 52, 45);
  rect("#e5d9bb", -27, -48, 54, 36);
  rect("#faf0d7", -25, -50, 50, 3);
  rect("#908675", -23, -45, 46, 29);
  rect("#183f32", -21, -43, 42, 25);
  rect("#102f26", -19, -44, 38, 27);
  ctx.fillStyle = "rgba(124, 255, 161, " + (0.12 + pulse * 0.55) + ")";
  ctx.fillRect(-19, -42, 38, 23);
  for (let row = -40; row < -19; row += 4) rect("#24533f", -18, row, 36, 1);
  ctx.fillStyle = "#acffba";
  function pixels(rows: string[], left: number, top: number) {
    rows.forEach((row, dy) => {
      for (let dx = 0; dx < row.length; dx++) {
        if (row[dx] === "1") ctx.fillRect(left + dx * 2, top + dy * 2, 2, 2);
      }
    });
  }
  const blinking = now % 3100 < 130;
  const glance = Math.round(Math.sin(now / 1000) * 1.4);
  pixels(eyes[blinking ? "blink" : face[0]], -12 + glance, -39);
  pixels(eyes[blinking ? "blink" : face[1]], 6 + glance, -39);
  pixels(mouths[face[2]], -5, -28);
  if (compiled) pixels(["001", "101", "010"], 12, -27);
  rect("#5d8f55", 17, -14, 4, 2);

  // Desktop unit with drive slot, keyboard and wired mouse.
  rect("#8c8170", -30, -8, 60, 9);
  rect("#dacfad", -29, -7, 58, 6);
  rect("#574f43", 8, -5, 16, 2);
  rect("#61584a", -30, 4, 48, 8);
  rect("#e9dfc8", -29, 3, 46, 7);
  for (let key = -26; key < 15; key += 5) rect("#9b917e", key, 4, 3, 2);
  rect("#a79c87", -16, 7, 19, 2);
  ctx.strokeStyle = "#716858";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(25, -4);
  ctx.bezierCurveTo(39, -7, 38, 1, 30, 4);
  ctx.stroke();
  rect("#675e50", 24, 5, 11, 8);
  rect("#e3d7bb", 25, 3, 9, 8);
  rect("#998e7b", 29, 3, 1, 4);
  ctx.restore();
}

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tilt = useRef<number | null>(null);
  const [tiltEnabled, setTiltEnabled] = useState(false);
  const [permissionPending, setPermissionPending] = useState(false);
  const [status, setStatus] = useState("");
  const [score, setScore] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [started, setStarted] = useState(false);
  const playing = useRef(false);

  async function toggleTilt() {
    if (tiltEnabled) {
      setTiltEnabled(false);
      setStatus("");
      return;
    }

    const api = window.DeviceOrientationEvent as OrientationAPI | undefined;
    if (!window.isSecureContext || !api) {
      setStatus("Eğme kontrolü kullanılamıyor. Parmağını sağa sola kaydırabilirsin.");
      return;
    }

    setPermissionPending(true);
    setStatus("");
    try {
      if (api.requestPermission && await api.requestPermission() !== "granted") {
        setStatus("İzin verilmedi. Parmağını sağa sola kaydırabilirsin.");
        return;
      }
      setTiltEnabled(true);
    } catch {
      setStatus("Eğme kontrolü kullanılamıyor. Parmağını sağa sola kaydırabilirsin.");
    } finally {
      setPermissionPending(false);
    }
  }

  useEffect(() => {
    if (!tiltEnabled) return;

    let neutral: number | null = null;
    const receiveTilt = (event: DeviceOrientationEvent) => {
      const angle = screen.orientation?.angle ?? 0;
      const portrait = angle % 180 === 0;
      const reading = portrait ? event.gamma : event.beta;
      if (reading === null) return;
      neutral ??= reading;
      clearTimeout(timeout);
      const direction = angle === 90 || angle === 180 ? -1 : 1;
      tilt.current = Math.max(-1, Math.min(1, (reading - neutral) * direction / 24));
    };
    const timeout = window.setTimeout(() => {
      setTiltEnabled(false);
      setStatus("Sensör verisi alınamadı. Parmağını sağa sola kaydırabilirsin.");
    }, 2500);
    window.addEventListener("deviceorientation", receiveTilt);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("deviceorientation", receiveTilt);
      tilt.current = null;
    };
  }, [tiltEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (stopped || !canvas || !hero || !ctx) return;
    const page = hero.parentElement ?? hero;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let laptop = 0.5;
    let scrollPosition = window.scrollY;
    let scrollOffset = 0;
    let pointer = 0.5;
    let moved = false;
    let pointerUntil = 0;
    let previousTime = 0;
    let frame = 0;
    let animationVisible = false;
    let biteTime = 0;
    let nextWord = 0;
    let caught = 0;
    let compiledUntil = 0;
    const idleFace: Face = ["open", "open", "smile"];
    let reaction: Face = idleFace;
    let reactionUntil = 0;
    let introIndex = 0;
    let goldUntil = 0;
    function loadLogo(src: string) {
      const image = new Image();
      image.src = src;
      return image;
    }
    const logos = ["/vscode.ico", "/visual-studio-2026.webp", "/excel.png"].map(loadLogo);
    const rareLogos = ["/openai.svg", "/claude.svg", "/gemini.svg"].map(loadLogo);
    let groups: PageGroup[] = [];
    let groupIndex = -1;
    let currentSection: Element = hero;
    let fragmentIndex = 0;
    let nextDrop = 0;
    let fallRate = startingLetterSpeed;
    let scrollTarget: number | null = null;
    let pageFinished = false;
    const items: FallingItem[] = [];
    const dimmed = typeof Highlight === "function" && CSS.highlights ? new Highlight() : null;
    const dimmedElements = new Set<Element>();

    function spawnItem(y: number): FallingItem {
      if (caught < 6) {
        const side = Math.random() < 0.5 ? 0.12 : 0.72;
        const turn = introIndex++;
        const rare = Math.random() < 0.05;
        const pool = rare ? rareLogos : logos;
        const logo = pool[Math.floor(Math.random() * pool.length)];
        let value: FallingItem["value"] = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];
        if ((rare || turn % 2 === 1) && logo.complete && logo.naturalWidth) value = logo;
        const halfWidth = typeof value === "string"
          ? value.length * (width < 640 ? 12 : 15) * 0.31 + 8
          : 20;
        const margin = Math.min(0.49, halfWidth / Math.max(1, width));
        return {
          value,
          x: Math.max(margin, Math.min(1 - margin, side + Math.random() * 0.16)),
          y,
        };
      }
      return {
        value: WORDS[nextWord++ % WORDS.length],
        x: 0.14 + Math.random() * 0.72,
        y,
      };
    }

    function advanceGroup(now: number) {
      const group = groups[++groupIndex];
      if (!group) {
        pageFinished = true;
        nextDrop = now + 500;
        return;
      }
      const rect = group.anchor.getBoundingClientRect();
      const section = group.anchor.closest("section") ?? currentSection;
      const enteringSection = section !== currentSection;
      currentSection = section;
      const viewport = window.innerHeight;
      if (enteringSection || groupIndex === 1 || (section !== hero && rect.bottom > viewport * 0.72)) {
        const top = window.scrollY + rect.top - Math.max(80, viewport * 0.24);
        const limit = document.documentElement.scrollHeight - viewport;
        scrollTarget = Math.max(window.scrollY, Math.min(top, limit));
      }
      for (let remaining = group.fragments.length - 1; remaining > 0; remaining--) {
        const other = Math.floor(Math.random() * (remaining + 1));
        [group.fragments[remaining], group.fragments[other]] = [group.fragments[other], group.fragments[remaining]];
      }
      fragmentIndex = 0;
      nextDrop = now + (groupIndex === 0 ? 250 : 100);
    }

    function dropPageContent(now: number, elapsed: number, stage: typeof stages[number]) {
      if (scrollTarget !== null) {
        const target = Math.min(scrollTarget, document.documentElement.scrollHeight - window.innerHeight);
        const distance = target - window.scrollY;
        if (distance > 2) {
          window.scrollBy({ top: Math.min(distance, Math.max(2, distance * (1 - Math.exp(-7 * elapsed)))), behavior: "instant" });
          return;
        }
        scrollTarget = null;
      }
      if (now < nextDrop) return;
      if (pageFinished) {
        items.push(spawnItem(-24));
        nextDrop = now + stage.interval;
        return;
      }

      const group = groups[groupIndex];
      if (!group || fragmentIndex >= group.fragments.length) {
        advanceGroup(now);
        return;
      }

      const batchSize = stage.batch;
      const end = Math.min(fragmentIndex + batchSize, group.fragments.length);
      for (; fragmentIndex < end; fragmentIndex++) {
        items.push({
          ...group.fragments[fragmentIndex],
          x: 0.14 + Math.random() * 0.72,
          y: -24 - Math.random() * 20,
        });
      }
      nextDrop = now + (fragmentIndex === group.fragments.length ? Math.max(800, stage.interval) : stage.interval);
    }

    function detachSource(item: FallingItem, bounds: DOMRect, catchY: number) {
      const source = item.source;
      if (!source) return;
      const rect = source.getBoundingClientRect();
      const y = rect.top - bounds.top + rect.height / 2;
      if (rect.width && y >= 0 && y < catchY - 30) {
        item.x = (rect.left - bounds.left + rect.width / 2) / width;
        item.y = y;
      }
      if (source instanceof Range) {
        dimmed?.add(source);
      } else {
        source.classList.add("hero-fallen-source");
        dimmedElements.add(source);
      }
      item.source = undefined;
    }

    function render(now: number, elapsed: number) {
      if (!ctx || !width || !height) return;
      const scale = width < 640 ? 1.3 : 1.7;
      const scrollDelta = window.scrollY - scrollPosition;
      scrollPosition = window.scrollY;
      if (caught >= 6) {
        scrollOffset = Math.max(-Math.min(160, height * 0.24), Math.min(45, scrollOffset - scrollDelta));
        scrollOffset *= Math.exp(-elapsed * 7);
      }
      const bottom = height - (caught >= 6 || width < 640 ? 80 : 62) + scrollOffset;
      const catchY = bottom - 56 * scale;
      const catchBottom = bottom + 17 * scale;
      const catchHalfWidth = 42 * scale;
      const target = items.reduce((closest, item) => !item.source && item.y > closest.y && item.y < catchY ? item : closest, { x: laptop, y: -Infinity });
      const desired = tilt.current !== null
        ? 0.5 + tilt.current * 0.36
        : caught < 6 || now < pointerUntil ? pointer : target.x;
      const margin = Math.min(0.45, 38 * scale / width);
      const position = Math.max(margin, Math.min(1 - margin, desired));
      laptop += (position - laptop) * Math.min(1, elapsed * 4.5);
      biteTime = Math.max(0, biteTime - elapsed);

      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = "bold " + (caught >= 6 ? 23 : width < 640 ? 12 : 15) + "px monospace";

      const stage = stages.findLast(level => caught >= level.score) ?? stages[0];
      const speedLevel = Math.floor(Math.min(caught, 200) / 5);
      const targetRate = startingLetterSpeed + Math.max(0, speedLevel - 1) * 0.005;
      fallRate += (targetRate - fallRate) * (1 - Math.exp(-elapsed));
      const speed = caught >= 6 ? height * fallRate : Math.max(64, height / 5) * (1 + speedLevel * 0.05);
      let unlocked = false;
      if (caught >= 6 && elapsed) dropPageContent(now, elapsed, stage);
      for (let index = 0; index < items.length;) {
        const item = items[index];
        if (item.source) {
          item.y += elapsed * speed;
          if (item.y < -24) {
            index++;
            continue;
          }
          const bounds = canvas?.getBoundingClientRect();
          if (bounds) detachSource(item, bounds, catchY);
        }
        const nextY = item.y + elapsed * speed;
        const isText = typeof item.value === "string";
        const halfHeight = isText ? 12 : 20;
        const overlapsHeight = nextY + halfHeight >= catchY && item.y - halfHeight <= catchBottom;
        const inReach = playing.current && overlapsHeight;
        const halfWidth = inReach && typeof item.value === "string"
          ? ctx.measureText(item.value).width / 2 + (caught < 6 ? 8 : 0)
          : 20;
        if (inReach && Math.abs(item.x - laptop) * width <= catchHalfWidth + halfWidth) {
          if (caught < 6 && typeof item.value !== "string" && rareLogos.includes(item.value)) goldUntil = now + 850;
          else if (caught < 6 && typeof item.value === "string") compiledUntil = now + 850;
          if (typeof item.value !== "string" && caught < 6) {
            reaction = logoFaces[new URL(item.value.src).pathname] ?? idleFace;
            reactionUntil = now + 1600;
          } else if (now >= reactionUntil) {
            reaction = ["happy", "happy", "grin"];
            reactionUntil = now + 650;
          }
          caught++;
          setScore(caught);
          unlocked ||= caught === 6;
          biteTime = 0.35;
          if (caught >= 6) {
            items.splice(index, 1);
            if (unlocked) break;
            continue;
          }
          Object.assign(item, spawnItem(item.y - height - 45));
        } else if (nextY > height + 20) {
          if (caught >= 6) {
            items.splice(index, 1);
            continue;
          }
          Object.assign(item, spawnItem(-32));
        } else {
          item.y = nextY;
        }

        const x = Math.round(item.x * width);
        const y = Math.round(item.y);
        if (typeof item.value === "string") {
          if (caught < 6) {
            const labelWidth = Math.ceil(ctx.measureText(item.value).width) + 16;
            ctx.fillStyle = "#052e16";
            ctx.fillRect(x - labelWidth / 2, y - 12, labelWidth, 24);
          }
          ctx.fillStyle = caught >= 6 ? "#592477" : "#72ff96";
          ctx.fillText(item.value, x, y);
        } else if (item.value.complete && item.value.naturalWidth) {
          const ratio = 40 / Math.max(item.value.naturalWidth, item.value.naturalHeight);
          const fragmentWidth = item.value.naturalWidth * ratio;
          const fragmentHeight = item.value.naturalHeight * ratio;
          ctx.drawImage(item.value, x - fragmentWidth / 2, y - fragmentHeight / 2, fragmentWidth, fragmentHeight);
        }
        index++;
      }

      if (unlocked) {
        groups = getPageContent(page);
        if (dimmed) CSS.highlights.set("laptop-fallen", dimmed);
        items.length = 0;
        advanceGroup(now);
      }
      ctx.save();
      if (now < goldUntil) {
        ctx.shadowColor = "#ffbd20";
        ctx.shadowBlur = 22 * Math.min(1, (goldUntil - now) / 350);
      }
      drawRetroPC(ctx, laptop * width, bottom, scale, Math.sin((biteTime / 0.35) * Math.PI),
        now < reactionUntil ? reaction : idleFace, now, now < compiledUntil, stage);
      ctx.restore();
      if (!playing.current) return;
      ctx.font = "bold 13px monospace";
      ctx.fillStyle = caught >= 6 ? "#592477" : "#72162d";
      ctx.fillText(String(caught).padStart(2, "0"), laptop * width, bottom + 13 * scale + 10);
      if (!moved && tilt.current === null && caught === 0) {
        const offset = reducedMotion.matches ? 0 : Math.sin(now / 300) * 4;
        ctx.fillText("←  Sağa sola kaydır  →", laptop * width + offset, bottom + 13 * scale + 28);
      }
    }

    function tick(now: number) {
      if (!document.querySelector('[role="dialog"][aria-modal="true"]')) {
        render(now, previousTime ? Math.min(0.05, (now - previousTime) / 1000) : 0);
      }
      previousTime = now;
      frame = requestAnimationFrame(tick);
    }

    function updateLoop() {
      cancelAnimationFrame(frame);
      previousTime = 0;
      if ((animationVisible || caught >= 6) && !document.hidden) {
        frame = requestAnimationFrame(tick);
      } else {
        render(performance.now(), 0);
      }
    }

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
      if (caught < 6 && items.length === 0) {
        items.push(spawnItem(height * 0.12), spawnItem(height * 0.34), spawnItem(height * 0.56));
      }
      render(performance.now(), 0);
    });
    const visibility = new IntersectionObserver(([entry]) => {
      animationVisible = entry.isIntersecting;
      updateLoop();
    });

    const movePointer = (event: PointerEvent) => {
      if (!playing.current) return;
      const bounds = canvas.getBoundingClientRect();
      if (caught < 6 && (event.clientY < bounds.top || event.clientY > bounds.bottom)) return;
      pointer = (event.clientX - bounds.left) / (width || 1);
      if (Math.abs(pointer - 0.5) > 0.08) moved = true;
      pointerUntil = performance.now() + 1800;
    };

    resize.observe(canvas);
    visibility.observe(hero);
    page.addEventListener("pointermove", movePointer, { passive: true });
    reducedMotion.addEventListener("change", updateLoop);
    document.addEventListener("visibilitychange", updateLoop);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      page.removeEventListener("pointermove", movePointer);
      reducedMotion.removeEventListener("change", updateLoop);
      document.removeEventListener("visibilitychange", updateLoop);
      if (dimmed) CSS.highlights.delete("laptop-fallen");
      for (const element of dimmedElements) element.classList.remove("hero-fallen-source");
    };
  }, [stopped]);

  return (
    <>
      <canvas ref={canvasRef} hidden={stopped} aria-hidden="true" data-easter-egg={score >= 6} className={`hero-laptop-canvas pointer-events-none inset-0 h-full w-full opacity-50 motion-reduce:opacity-30 ${score >= 6 ? "fixed z-25" : "absolute"}`} />
      {!started && (
        <button type="button" data-animation-controls onClick={() => {
          playing.current = true;
          setStarted(true);
        }}
          aria-label="Tıkla ve oyunu başlat"
          className="absolute bottom-8 left-1/2 z-20 flex h-32 w-28 -translate-x-1/2 cursor-pointer items-end justify-center rounded-lg text-xs font-semibold text-red-900 focus-visible:outline-2 sm:bottom-3 sm:h-36 sm:w-36">
          Tıkla
        </button>
      )}
      {score >= 6 && !stopped && (
        <button
          data-animation-controls
          type="button"
          onClick={() => {
            window.scrollTo({ top: window.scrollY, behavior: "instant" });
            setStopped(true);
            setTiltEnabled(false);
            setScore(0);
          }}
          className="fixed bottom-4 left-4 z-30 rounded-full border border-violet-200 bg-white px-3 py-1.5 text-xs font-semibold text-violet-900 shadow-sm"
        >
          Animasyonu durdur
        </button>
      )}
      {started && !stopped && <div data-animation-controls className="absolute right-4 bottom-3 z-20 text-right [@media(pointer:fine)]:hidden motion-reduce:hidden">
        <button
          type="button"
          aria-pressed={tiltEnabled}
          disabled={permissionPending}
          onClick={toggleTilt}
          className="rounded-full border border-red-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-red-800 shadow-sm hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-700"
        >
          {tiltEnabled ? "Eğme kontrolünü kapat" : "Telefonu eğerek oyna"}
        </button>
        {status && <p role="status" className="mt-1 max-w-64 rounded-lg bg-white px-2 py-1 text-xs text-zinc-700">{status}</p>}
      </div>}
    </>
  );
}
