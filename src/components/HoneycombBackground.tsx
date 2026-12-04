import { useEffect, useMemo, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion';
import './HoneycombBackground.css';

const HEX_RADIUS = 70;
const COLS = 20;
const ROWS = 15;

const HoneycombBackground = () => {
  // La capa que sigue al mouse. Las variables van en ella y no en el
  // contenedor: así cada movimiento recalcula estilos solo de esta capa.
  const highlightRef = useRef<SVGSVGElement>(null);

  // El panal se dibuja con un patrón SVG que se repite: una baldosa con
  // las celdas que la tocan. Se ve igual que dibujar 300 hexágonos sueltos,
  // pero son unos pocos nodos en vez de 600 (dos capas), y el HTML de cada
  // página pesa unos 60 KB menos.
  const { tile, tileWidth, tileHeight, viewBoxWidth, viewBoxHeight } = useMemo(() => {
    const sqrt3div2 = Math.sqrt(3) / 2;
    const r = HEX_RADIUS;
    const w = r * Math.sqrt(3); // distancia entre centros en una fila
    const h = r * 3; // dos filas: la segunda va corrida media celda

    const hex = (cx: number, cy: number) =>
      [
        [cx, cy - r],
        [cx + r * sqrt3div2, cy - r / 2],
        [cx + r * sqrt3div2, cy + r / 2],
        [cx, cy + r],
        [cx - r * sqrt3div2, cy + r / 2],
        [cx - r * sqrt3div2, cy - r / 2],
      ]
        .map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`)
        .join(' ');

    // Centros de todas las celdas que tocan la baldosa [0, w] x [0, h].
    const centers = [
      [-w / 2, r], [w / 2, r], [(3 * w) / 2, r],
      [0, -r / 2], [w, -r / 2],
      [0, 2.5 * r], [w, 2.5 * r],
      [w / 2, 4 * r],
    ];

    return {
      tile: centers.map(([cx, cy]) => hex(cx, cy)),
      tileWidth: w,
      tileHeight: h,
      viewBoxWidth: COLS * w + w,
      viewBoxHeight: ROWS * r * 1.5 + r,
    };
  }, []);

  useEffect(() => {
    const highlight = highlightRef.current;
    if (!highlight) return;

    if (prefersReducedMotion()) return;
    if (window.innerWidth < 768) return;

    let rafId = 0;
    let pendingX = 0;
    let pendingY = 0;
    let scheduled = false;

    const handleMouseMove = (e: MouseEvent) => {
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (scheduled) return;
      scheduled = true;
      rafId = requestAnimationFrame(() => {
        highlight.style.setProperty('--mouse-x', `${pendingX}px`);
        highlight.style.setProperty('--mouse-y', `${pendingY}px`);
        scheduled = false;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const layer = (id: string) => (
    <>
      <defs>
        <pattern id={id} width={tileWidth} height={tileHeight} patternUnits="userSpaceOnUse">
          {tile.map((points) => (
            <polygon key={points} points={points} />
          ))}
        </pattern>
      </defs>
      <rect width={viewBoxWidth} height={viewBoxHeight} fill={`url(#${id})`} />
    </>
  );

  return (
    <div className="hex-bg" aria-hidden="true">
      <svg
        className="hex-bg-svg base"
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        preserveAspectRatio="xMidYMid slice"
      >
        {layer('hex-bg-base')}
      </svg>
      <svg
        ref={highlightRef}
        className="hex-bg-svg highlight"
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        preserveAspectRatio="xMidYMid slice"
      >
        {layer('hex-bg-highlight')}
      </svg>
    </div>
  );
};

export default HoneycombBackground;
