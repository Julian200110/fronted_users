import logoSrc from "../assets/logo.png";

interface LogoProps {
  /** Tamaño del texto, p.ej. "text-xl" o "text-2xl". Se mapea a la altura de la imagen. */
  size?: string;
  /** Si true, envuelve el logo en una placa negra redondeada. */
  badge?: boolean;
}

const sizeToHeight: Record<string, string> = {
  "text-lg": "h-8",
  "text-xl": "h-10",
  "text-2xl": "h-12",
  "text-3xl": "h-16",
};

export function Logo({ size = "text-xl", badge = true }: LogoProps) {
  const heightClass = sizeToHeight[size] ?? "h-10";

  const content = (
    <img
      src={logoSrc}
      alt="Hired Experts"
      className={`${heightClass} w-auto`}
    />
  );

  if (!badge) return content;

  return (
    <div className="inline-flex rounded-2xl bg-black px-3.5 py-2.5 shadow-lg">
      {content}
    </div>
  );
}
