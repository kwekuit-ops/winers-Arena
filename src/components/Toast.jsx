import { useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';

/**
 * Toast – small animated notification that auto-dismisses.
 * Props:
 *   message  – string to display
 *   onDone   – called after the toast has fully exited
 */
export default function Toast({ message, onDone }) {
  const ref = useRef(null);

  useEffect(() => {
    // Start exit animation after 1.8 s, fire onDone after 0.3 s more
    const exitTimer = setTimeout(() => {
      if (ref.current) ref.current.classList.add('toast-exit');
      const doneTimer = setTimeout(onDone, 300);
      return () => clearTimeout(doneTimer);
    }, 1800);

    return () => clearTimeout(exitTimer);
  }, [onDone]);

  return (
    <div ref={ref} className="toast" role="status" aria-live="polite">
      <span className="toast-icon">
        <CheckCircle2 size={16} strokeWidth={2.5} />
      </span>
      {message}
    </div>
  );
}
