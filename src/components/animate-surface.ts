const staticMedia = "(prefers-reduced-motion: reduce), (forced-colors: active)";

// Start just ahead of the viewport. Short batches leave room for a tap or a scroll
// between passes over the image, even on browsers without requestIdleCallback.
export function prepareSurface(
  canvas: HTMLCanvasElement,
  work: Generator<void, void | (() => void)>,
  source?: HTMLImageElement,
) {
  let idle = 0;
  let timer = 0;
  let stop: void | (() => void);
  let near = false;
  let finished = false;
  const still = matchMedia(staticMedia);
  const observer = new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      schedule();
    },
    { rootMargin: "650px 0px" },
  );

  function ready() {
    // The image-backed water layer is motion only. The moon and star field also
    // supply static detail when motion is disabled.
    return (
      !finished &&
      near &&
      !document.hidden &&
      (!source || (source.complete && source.naturalWidth > 0 && !still.matches)) &&
      !document.querySelector("dialog[open]")
    );
  }
  function schedule() {
    if (idle || timer || !ready()) return;
    if (typeof requestIdleCallback === "function") {
      idle = requestIdleCallback(run, { timeout: 60 });
    } else {
      timer = window.setTimeout(run, 0);
    }
  }
  function run(deadline?: IdleDeadline) {
    idle = timer = 0;
    if (!ready()) return;
    const end = performance.now() + 4;
    do {
      const step = work.next();
      if (step.done) {
        finished = true;
        stop = step.value;
        disconnect();
        return;
      }
    } while (performance.now() < end && (!deadline || deadline.timeRemaining() > 1));
    schedule();
  }
  function disconnect() {
    observer.disconnect();
    source?.removeEventListener("load", schedule);
    still.removeEventListener("change", schedule);
    document.removeEventListener("visibilitychange", schedule);
    document.removeEventListener("close", schedule, true);
  }
  observer.observe(canvas);
  source?.addEventListener("load", schedule);
  still.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
  document.addEventListener("close", schedule, true);
  return () => {
    finished = true;
    disconnect();
    if (idle) cancelIdleCallback(idle);
    window.clearTimeout(timer);
    if (stop) stop();
  };
}

// A local clock keeps motion continuous when a visitor returns from another tab or chapter.
export function animateSurface(
  canvas: HTMLCanvasElement,
  fps: number,
  paint: (context: CanvasRenderingContext2D, seconds: number) => void,
) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const still = matchMedia(staticMedia);
  let visible = false;
  let frame = 0;
  let previous = 0;
  let elapsed = 0;
  let next = 0;
  function render(now: number) {
    frame = requestAnimationFrame(render);
    if (now < next - 1) return;
    next = next ? Math.max(now + 1, next + 1000 / fps) : now + 1000 / fps;
    if (previous) elapsed += Math.min(now - previous, 100) / 1000;
    previous = now;
    paint(context!, elapsed);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = next = 0;
    if (visible && !document.hidden && !still.matches && !document.querySelector("dialog[open]")) {
      frame = requestAnimationFrame(render);
    } else if (still.matches) {
      context!.resetTransform();
      context!.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  function dialogChanged(event: Event) {
    if (event.target instanceof HTMLDialogElement) sync();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(canvas);
  still.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  document.addEventListener("toggle", dialogChanged, true);
  document.addEventListener("close", dialogChanged, true);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    still.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
    document.removeEventListener("toggle", dialogChanged, true);
    document.removeEventListener("close", dialogChanged, true);
    context.resetTransform();
    context.clearRect(0, 0, canvas.width, canvas.height);
  };
}
