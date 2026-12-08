import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// Shows one photo enlarged over the page. Closes on the × button, a tap
// outside the photo, or Escape. No next/previous on purpose.
export default function Lightbox({ src, alt, caption, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const opener = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={caption || alt} onClick={onClose}>
      <button ref={closeRef} type="button" className="lightbox-close" aria-label="Închide" onClick={onClose}>
        <span aria-hidden="true">×</span>
      </button>
      <figure className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
        <img src={src} alt={alt} />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </div>,
    document.body,
  );
}
