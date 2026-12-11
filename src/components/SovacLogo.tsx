interface SovacLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

const ATTACHED_LOGO_SRC = '/assets/aistudio/Logo_Sovac__f03a5910.png';

export function SovacLogo({ variant = 'light', className = '' }: SovacLogoProps) {
  if (variant === 'dark') {
    return (
      <span
        className={`inline-flex items-center bg-white px-3.5 py-2 rounded-xl select-none shrink-0 shadow-sm ${className}`}
      >
        <img
          src={ATTACHED_LOGO_SRC}
          alt="SOVAC+ s.r.l."
          className="h-8 sm:h-9 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none shrink-0 ${className}`}>
      <img
        src={ATTACHED_LOGO_SRC}
        alt="SOVAC+ s.r.l."
        className="h-9 sm:h-10 w-auto object-contain"
      />
    </span>
  );
}
