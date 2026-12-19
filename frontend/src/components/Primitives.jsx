import { useId } from 'react';

export function SectionHeading({ eyebrow, title, text, light = false, center = false, className = '' }) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && <p className={`eyebrow ${light ? 'eyebrow-light' : ''} ${center ? 'justify-center' : ''}`}>{eyebrow}</p>}
      <h2 className={`h2 mt-4 ${light ? 'text-white' : ''}`}>{title}</h2>
      {text && <p className={`lead mt-5 ${center ? 'mx-auto' : ''} ${light ? 'text-slate-300' : ''}`}>{text}</p>}
    </div>
  );
}

export function Photo({ src, alt, className = '', width = 1600, height = 1067, eager = false }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-navy/10 ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        {...(eager ? { fetchpriority: 'high' } : {})}
        className="h-full w-full object-cover saturate-[0.85]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/45 via-navy/10 to-navy/5" />
    </div>
  );
}

export function LinePattern({ className = '' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      <defs>
        <pattern id={`p${id}`} width="64" height="64" patternUnits="userSpaceOnUse">
          <path d="M0 64L64 0M-16 16L16 -16M48 80L80 48" stroke="currentColor" strokeWidth="1" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#p${id})`} />
    </svg>
  );
}
