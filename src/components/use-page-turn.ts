import { useCallback, useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";

type Direction = 1 | -1;
type Turn = { target: number; direction: Direction; corner: number };
type Motion = { progress: number; destination: 0 | 1 | null; update?: () => void };
type Drag = {
  id: number;
  startX: number;
  startY: number;
  lastX: number;
  lastTime: number;
  velocity: number;
  direction?: Direction;
  width: number;
  corner: number;
};
type Options = {
  index: number;
  count: number;
  hasMore: boolean;
  busy: boolean;
  loadMore: () => void;
  commit: (index: number) => void;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (p: number) => p * p * (3 - 2 * p);
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The exposed sheet stays still. The top sheet and its reverse meet at the same
// slanted crease, so neither the handwriting nor the photograph needs rasterizing.
function prepareFold(book: HTMLDivElement, turn: Turn) {
  const live = book.querySelector<HTMLElement>(".diary-live")!;
  const preview = book.querySelector<HTMLElement>(".diary-preview")!;
  const flap = book.querySelector<HTMLElement>(".page-flap")!;
  const back = book.querySelector<HTMLElement>(".page-reverse")!;
  const shade = book.querySelector<HTMLElement>(".crease-shadow")!;
  const front = turn.direction === 1 ? live : preview;
  const { width, height: start } = live.getBoundingClientRect();
  const end = preview.getBoundingClientRect().height;
  const spine = width * parseFloat(getComputedStyle(book).getPropertyValue("--spine")) / 100;
  const travel = width - spine;
  book.style.height = start + "px";
  book.dataset.turn = turn.direction === 1 ? "forward" : "backward";

  return {
    paint(progress: number, settle: number) {
      const p = turn.direction === 1 ? progress : 1 - progress;
      const height = start + (end - start) * settle;
      const lift = Math.sin(Math.PI * p);
      const crease = width - travel * p;
      const skew = turn.corner * lift * Math.min(travel * 0.24, height * 0.23);
      const top = crease + skew / 2;
      const bottom = crease - skew / 2;
      const mask = "polygon(0 0," + top + "px 0," + bottom + "px 100%,0 100%)";
      // A single page rolls off the left edge. On a spread its back lands on
      // the narrower photograph leaf, exactly aligned with the stitched seam.
      const reach = (spine || width) * p;
      const angle = Math.atan(skew / height);
      const rotation = angle * (1 + (spine || width) / travel);
      if (start !== end && settle > 0) book.style.height = height + "px";
      front.style.clipPath = flap.style.clipPath = mask;
      flap.style.opacity = String(Math.min(1, p * 16));
      // Foreshorten the lifted paper around the fold, keeping the seam fixed.
      back.style.transform = "translate3d(" + crease + "px,0,0) rotate(" + rotation +
        "rad) scaleX(" + (1 - lift * 0.09) + ") translateX(" + -reach + "px)";
      shade.style.transform = "translate3d(" + crease + "px,0,0) rotate(" + angle + "rad) scaleX(" + (0.22 + lift * 0.78) + ")";
      shade.style.opacity = String(Math.min(1, lift * 4));
    },
    clear() {
      front.style.removeProperty("clip-path");
      book.style.removeProperty("height");
      delete book.dataset.turn;
    },
  };
}

export function usePageTurn({ index, count, hasMore, busy, loadMore, commit }: Options) {
  const book = useRef<HTMLDivElement>(null);
  const motion = useRef<Motion | null>(null);
  const drag = useRef<Drag | null>(null);
  const swiped = useRef(false);
  const [turn, setTurn] = useState<Turn | null>(null);
  const enabled = count > 1 || hasMore;

  function reset() {
    drag.current = null;
    motion.current = null;
    setTurn(null);
  }

  const begin = useCallback((direction: Direction, gesture?: Drag) => {
    if (!enabled || busy || motion.current) return;
    if (direction > 0 && index === count - 1 && hasMore) {
      if (!gesture) loadMore();
      return;
    }
    const target = (index + direction + count) % count;
    if (reduced()) {
      if (!gesture) commit(target);
      return;
    }
    motion.current = { progress: 0, destination: gesture ? null : 1 };
    setTurn({ target, direction, corner: gesture?.corner ?? 1 });
  }, [busy, commit, count, enabled, hasMore, index, loadMore]);

  useLayoutEffect(() => {
    const element = book.current;
    const sheet = motion.current;
    if (!element || !turn || !sheet) return;
    const fold = prepareFold(element, turn);
    let frame = 0;
    let started: number | undefined;
    let from = 0;
    const finish = (accept: boolean) => {
      if (motion.current !== sheet) return;
      motion.current = null;
      drag.current = null;
      setTurn(null);
      if (accept) commit(turn.target);
    };
    function tick(now: number) {
      frame = 0;
      if (motion.current !== sheet || !sheet) return;
      if (sheet.destination === null) {
        fold.paint(sheet.progress, 0);
        return;
      }
      if (started === undefined) {
        from = sheet.progress;
        started = now;
      }
      const remaining = Math.abs(sheet.destination - from);
      const duration = 145 + remaining * (sheet.destination ? 415 : 225);
      const elapsed = clamp((now - started) / duration);
      const easing = from === 0 ? smooth(elapsed) : 1 - (1 - elapsed) ** 3;
      const progress = from + (sheet.destination - from) * easing;
      fold.paint(progress, sheet.destination * easing);
      if (elapsed >= 1) finish(sheet.destination === 1);
      else frame = requestAnimationFrame(tick);
    }
    sheet.update = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    fold.paint(sheet.progress, 0);
    if (sheet.destination !== null) sheet.update();
    const interrupt = () => finish(sheet.destination === 1);
    window.addEventListener("resize", interrupt);
    window.addEventListener("blur", interrupt);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", interrupt);
      window.removeEventListener("blur", interrupt);
      fold.clear();
    };
  }, [turn, commit]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    swiped.current = false;
    if (!enabled || busy || motion.current || !event.isPrimary || event.button !== 0) return;
    const target = event.target as Element;
    if (target.closest("a, .post-tools, .sender-copy")) return;
    if (event.pointerType === "mouse") {
      // Leave the writer's text selectable and preserve ordinary clicks on the print.
      if (target.closest("blockquote, figcaption, .postheading")) return;
      const surface = target.closest(".travel-print") ?? event.currentTarget;
      surface.setPointerCapture(event.pointerId);
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const y = (event.clientY - bounds.top) / bounds.height;
    drag.current = {
      id: event.pointerId, startX: event.clientX, startY: event.clientY,
      lastX: event.clientX, lastTime: event.timeStamp, velocity: 0, width: bounds.width,
      corner: y < 0.5 ? -1 + y : y,
    };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const hand = drag.current;
    if (!hand || hand.id !== event.pointerId) return;
    const dx = event.clientX - hand.startX;
    const dy = event.clientY - hand.startY;
    if (!hand.direction) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
      if (motion.current || Math.abs(dx) < Math.abs(dy) * 1.2) {
        drag.current = null;
        return;
      }
      event.currentTarget.setPointerCapture(hand.id);
      hand.direction = dx < 0 ? 1 : -1;
      swiped.current = true;
      begin(hand.direction, hand);
    }
    const dt = event.timeStamp - hand.lastTime;
    if (dt > 0) {
      const speed = (hand.lastX - event.clientX) * hand.direction / dt;
      const weight = hand.lastX === hand.startX ? 1 : Math.min(1, dt / 35);
      hand.velocity += (speed - hand.velocity) * weight;
    }
    hand.lastTime = event.timeStamp;
    hand.lastX = event.clientX;
    if (motion.current) {
      motion.current.progress = clamp(-dx * hand.direction / hand.width);
      motion.current.update?.();
    }
  }

  function release(event: PointerEvent<HTMLDivElement>, cancel = false) {
    const hand = drag.current;
    if (!hand || hand.id !== event.pointerId) return;
    drag.current = null;
    if (!hand.direction) return;
    const distance = (hand.startX - event.clientX) * hand.direction;
    const velocity = event.timeStamp - hand.lastTime < 100 ? hand.velocity : 0;
    const accept = !cancel && velocity > -0.45 &&
      (distance > hand.width * 0.21 || (distance > 24 && velocity > 0.45));
    if (motion.current) {
      motion.current.destination = accept ? 1 : 0;
      motion.current.update?.();
    } else if (accept) {
      begin(hand.direction);
    }
  }

  return {
    book, turn, reset, move: begin,
    handlers: {
      onPointerDown, onPointerMove,
      onPointerUp: (event: PointerEvent<HTMLDivElement>) => release(event),
      onPointerCancel: (event: PointerEvent<HTMLDivElement>) => release(event, true),
      onLostPointerCapture: (event: PointerEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) release(event, true);
      },
      onClickCapture: (event: MouseEvent<HTMLDivElement>) => {
        if (swiped.current && event.detail) {
          event.preventDefault();
          event.stopPropagation();
        }
      },
    },
  };
}
