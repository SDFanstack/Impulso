type LogoProps = {
  className?: string;
  /** Muestra solo el símbolo, sin el texto. */
  markOnly?: boolean;
  size?: 'sm' | 'md' | 'xl';
};

const SIZES = {
  sm: { mark: 'h-6 w-6', text: 'text-lg tracking-[0.2em]' },
  md: { mark: 'h-8 w-8', text: 'text-2xl tracking-[0.22em]' },
  xl: { mark: 'h-12 w-12 sm:h-14 sm:w-14', text: 'text-4xl sm:text-5xl tracking-[0.24em]' },
};

export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M4 26L16 14l12 12" stroke="#52D6D0" strokeWidth="3.4" strokeLinecap="square" />
      <path d="M4 16L16 4l12 12" stroke="#52D6D0" strokeWidth="3.4" strokeLinecap="square" opacity="0.5" />
    </svg>
  );
}

/** Logotipo tipográfico de IMPULSO con símbolo ascendente. */
export default function Logo({ className = '', markOnly = false, size = 'md' }: LogoProps) {
  const s = SIZES[size];
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className={s.mark} />
      {!markOnly && (
        <span className={`font-display font-bold uppercase leading-none text-white ${s.text}`}>
          Impulso
        </span>
      )}
    </span>
  );
}
