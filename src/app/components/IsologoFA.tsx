/** Isologo FA del portfolio: "FA" en magenta sobre una tecla oscura de esquinas redondeadas.
 *  Es la versión de florenciaux.com; florenciaacuna.com usa la misma forma con el FA en cian (sistema compartido, ver docs/DESIGN_SYSTEM.md).
 *  `onDark`: sobre fondos oscuros (header oscuro, footer) la tecla lleva un borde fino para no perderse en el fondo. */
export function IsologoFA({ size = 28, onDark = false, accent = "#ff006e" }: { size?: number; onDark?: boolean; /** Color del FA: magenta en el portfolio, cian (#00e5ff) cuando representa a florenciaacuna.com. */ accent?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect
        x="0.5"
        y="0.5"
        width="27"
        height="27"
        rx="6"
        fill="#0a0a0a"
        stroke={onDark ? "rgba(255,255,255,0.22)" : "#0a0a0a"}
      />
      <text
        x="14"
        y="19.2"
        textAnchor="middle"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="500"
        fontSize="13"
        fill={accent}
        letterSpacing="-0.5"
      >
        FA
      </text>
    </svg>
  );
}
