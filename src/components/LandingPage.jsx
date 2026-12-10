import { useState, useCallback } from 'react';
import {
  Link2,
  CheckCheck,
} from 'lucide-react';

import { WHATSAPP_URL } from '../config';
import profileImg from '../assets/profile.jpg';
import Toast from './Toast';

/* ── WhatsApp SVG icon (official brand mark) ── */
const WhatsAppIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.981.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);


export default function LandingPage() {
  const [copied, setCopied]       = useState(false);
  const [showToast, setShowToast] = useState(false);

  /* ── Copy handler ── */
  const handleCopy = useCallback(async () => {
    if (copied) return;
    try {
      await navigator.clipboard.writeText(WHATSAPP_URL);
      setCopied(true);
      setShowToast(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Fallback for browsers without clipboard API */
      const el = document.createElement('textarea');
      el.value = WHATSAPP_URL;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.focus();
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setShowToast(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [copied]);

  return (
    <>
      <div className="page-wrapper">
        <main className="main-card" role="main">

          {/* ── 1. Logo ── */}
          <section className="logo-section" aria-label="Join Biggest Adwoa">
            <div className="logo-icon-wrap logo-avatar-wrap">
              <img src={profileImg} alt="Biggest Adwoa" className="logo-avatar" />
            </div>
            <h1 className="logo-name">Join Biggest Adwoa</h1>
            <p className="logo-bio">
              I am the Biggest Adwoa — join me, let&apos;s make money online.
            </p>
          </section>


          {/* ── 3 + 4 + 5. Buttons ── */}
          <div className="buttons-section">
            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              aria-label="Join Biggest Adwoa WhatsApp community"
            >
              <span className="btn-icon"><WhatsAppIcon /></span>
              Join WhatsApp Community
            </a>


            {/* Copy link */}
            <button
              type="button"
              onClick={handleCopy}
              className={`btn btn-copy${copied ? ' copied' : ''}`}
              aria-label="Copy the WhatsApp community link to clipboard"
              aria-pressed={copied}
            >
              <span className="btn-icon">
                {copied ? <CheckCheck size={18} strokeWidth={2.5} /> : <Link2 size={18} strokeWidth={2} />}
              </span>
              {copied ? '✓ Link Copied!' : 'Copy WhatsApp Link'}
            </button>
          </div>

          {/* ── Description ── */}
          <p className="logo-tagline" style={{marginTop: '20px', textAlign: 'center'}}>
            Join my WhatsApp channel to learn how to make money by playing games.
          </p>

        </main>
      </div>

      {/* ── Toast portal ── */}
      <div className="toast-container" aria-live="assertive" aria-atomic="true">
        {showToast && (
          <Toast
            message="WhatsApp link copied"
            onDone={() => setShowToast(false)}
          />
        )}
      </div>
    </>
  );
}
