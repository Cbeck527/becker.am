const windowSelector = '[data-draggable-window]';
const handleSelector = '[data-window-drag-handle]';
const controlsSelector = '.title-bar-controls';
const frontClass = 'window-front';
const draggingClass = 'window-dragging';
// Pointer travel, in pixels, that turns a press into a drag instead of a click.
const dragThreshold = 3;

type Point = {
  x: number;
  y: number;
};

type Drag = {
  panel: HTMLElement;
  pointerId: number;
  start: Point;
  offset: Point;
  moved: boolean;
};

const offsets = new Map<HTMLElement, Point>();
let drag: Drag | undefined;
// A drag that ends on a link must not also follow it; a plain click still does.
let suppressClickOn: HTMLElement | undefined;

document.addEventListener('pointerdown', startDrag);
document.addEventListener('pointermove', moveDrag);
document.addEventListener('pointerup', stopDrag);
document.addEventListener('pointercancel', stopDrag);
window.addEventListener('blur', endDrag);
window.addEventListener('resize', fitMovedWindows);
document.addEventListener('click', suppressDragClick, true);

function startDrag(event: PointerEvent) {
  if (drag || !event.isPrimary || event.button !== 0) {
    return;
  }

  const target = event.target;
  if (!(target instanceof Element) || target.closest(controlsSelector)) {
    return;
  }

  const handle = target.closest<HTMLElement>(handleSelector);
  const panel = handle?.closest<HTMLElement>(windowSelector);
  if (!panel) {
    return;
  }

  const offset = offsets.get(panel) ?? { x: 0, y: 0 };
  drag = {
    panel,
    pointerId: event.pointerId,
    start: { x: event.clientX, y: event.clientY },
    offset,
    moved: false,
  };

  document.querySelector(`.${frontClass}`)?.classList.remove(frontClass);
  panel.classList.add(frontClass);
  document.body.classList.add(draggingClass);
  event.preventDefault();
}

function moveDrag(event: PointerEvent) {
  if (!drag || event.pointerId !== drag.pointerId) {
    return;
  }

  const dx = event.clientX - drag.start.x;
  const dy = event.clientY - drag.start.y;
  drag.moved ||= Math.hypot(dx, dy) > dragThreshold;

  const point = fit(drag.panel, { x: drag.offset.x + dx, y: drag.offset.y + dy });

  move(drag.panel, point);
}

function stopDrag(event: PointerEvent) {
  if (!drag || event.pointerId !== drag.pointerId) {
    return;
  }

  if (drag.moved) {
    // The click follows pointerup in the same task, so clear the guard afterwards in case
    // the pointer was released somewhere that produces no click.
    suppressClickOn = drag.panel;
    setTimeout(() => {
      suppressClickOn = undefined;
    });
  }

  endDrag();
}

function suppressDragClick(event: MouseEvent) {
  if (suppressClickOn && event.target instanceof Node && suppressClickOn.contains(event.target)) {
    event.preventDefault();
  }
  suppressClickOn = undefined;
}

function endDrag() {
  drag = undefined;
  document.body.classList.remove(draggingClass);
}

function fitMovedWindows() {
  for (const [panel, offset] of offsets) {
    if (!panel.isConnected) {
      offsets.delete(panel);
      continue;
    }

    move(panel, fit(panel, offset));
  }
}

function fit(panel: HTMLElement, point: Point): Point {
  const handle = panel.querySelector<HTMLElement>(handleSelector);
  if (!handle) {
    return point;
  }

  const offset = offsets.get(panel) ?? { x: 0, y: 0 };
  const bounds = handle.getBoundingClientRect();

  return {
    x: fitAxis(point.x, offset.x - bounds.left, offset.x + window.innerWidth - bounds.right),
    y: fitAxis(point.y, offset.y - bounds.top, offset.y + window.innerHeight - bounds.bottom),
  };
}

function fitAxis(value: number, min: number, max: number) {
  if (min > max) {
    return min;
  }

  return Math.min(Math.max(value, min), max);
}

function move(panel: HTMLElement, point: Point) {
  offsets.set(panel, point);
  panel.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
}
