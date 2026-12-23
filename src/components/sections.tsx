import React from 'react';
import type { WidgetHandle } from '@friendlycaptcha/sdk';
import { EXPERIENCE, PERSONAL, PROJECTS } from '../data/content';
import { ExpRow, Icon, ProjRow, RowList, SOCIALS } from './ui';

// ── DotField — interactive monochrome canvas ─────────────────────────────────

export function DotField() {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let raf = 0, w = 0, h = 0;
    let dots: { x: number; y: number }[] = [];
    const mouse = { x: -9999, y: -9999 };
    const inkOf = () =>
      getComputedStyle(document.documentElement).getPropertyValue('--fg').trim() || '#000';
    let ink = inkOf();

    function build() {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      canvas.width  = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      const gap = 24;
      dots = [];
      const ox = (w % gap) / 2 + gap / 2;
      for (let y = gap / 2; y < h; y += gap)
        for (let x = ox; x < w; x += gap)
          dots.push({ x, y });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const R = 130;
      for (const d of dots) {
        const dx   = d.x - mouse.x, dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy) || 1;
        const f    = Math.max(0, 1 - dist / R);
        const r    = 1 + f * 2.4;
        const off  = f * 7;
        const nx   = d.x - (dx / dist) * off;
        const ny   = d.y - (dy / dist) * off;
        ctx.globalAlpha = 0.16 + f * 0.7;
        ctx.beginPath();
        ctx.arc(nx, ny, r, 0, Math.PI * 2);
        ctx.fillStyle = ink;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function loop() { draw(); raf = requestAnimationFrame(loop); }
    build(); draw();
    if (!reduce) loop();

    const onMove  = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave  = () => { mouse.x = -9999; mouse.y = -9999; };
    const onResize = () => { build(); draw(); };
    const obs = new MutationObserver(() => { ink = inkOf(); draw(); });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="hero-dots" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────

interface HeroProps {
  style: string;
}

export function Hero({ style }: HeroProps) {
  if (style === 'none') return null;
  if (style === 'whitespace')
    return <div className="hero-space" aria-hidden="true" />;
  if (style === 'dots') return <DotField />;
  if (style === 'statement') {
    return (
      <div className="hero-statement">
        <p>Details are the product.</p>
      </div>
    );
  }
  if (style === 'block') {
    return (
      <div className="hero-block" aria-hidden="true">
        <div className="wash" />
        <div className="wash-edge" />
        <div className="hero-block__mark">
          <span>Johannes</span><span>Homeier</span>
        </div>
      </div>
    );
  }
  // band (default)
  return (
    <div className="hero-band" aria-hidden="true">
      <div className="wash" />
      <div className="wash-edge" />
    </div>
  );
}

// ── Greeting (visitor's local time) ──────────────────────────────────────────
// Every variant is rendered statically; CSS reveals the one matching
// <html data-daypart>, which Layout.astro sets before first paint. This keeps
// the page static and avoids the greeting flashing/jumping on load.

const GREETINGS = [
  { part: 'morning', en: 'Good morning', ja: 'おはよう' },
  { part: 'day',     en: 'Hey',          ja: 'こんにちは' },
  { part: 'evening', en: 'Good evening', ja: 'こんばんは' },
  { part: 'night',   en: 'Good night',   ja: 'こんばんは' },
] as const;

function Greeting({ lang }: { lang: 'en' | 'ja' }) {
  return (
    <>
      {GREETINGS.map(g => (
        <span key={g.part} className="greet" data-greet={g.part}>{lang === 'en' ? g.en : g.ja}</span>
      ))}
    </>
  );
}

// ── Signature ────────────────────────────────────────────────────────────────

export function Signature() {
  return (
    <p className="signature" lang="ja"
      aria-label="Boku wa Yo desu. Demo hontou wa Mi desu.">
      <Greeting lang="ja" />、<ruby>僕<rt>ぼく</rt></ruby>は<span className="kana">よ</span>です。でも<ruby>本当<rt>ほんとう</rt></ruby>は<span className="kana">み</span>です。
    </p>
  );
}

// ── Rail (sidebar layout) ────────────────────────────────────────────────────

export function Rail() {
  return (
    <aside className="home-rail">
      <div className="rail-name">Johannes Homeier</div>
      <div className="rail-role">Product Engineer &amp; Tech Lead</div>
      <div className="rail-loc">Regensburg, DE</div>
      <div className="rail-socials">
        {SOCIALS.map(([icon, label, href]) => (
          <a key={icon} href={href} aria-label={label} target="_blank" rel="noreferrer">
            <Icon name={icon} size={18} />
          </a>
        ))}
      </div>
    </aside>
  );
}

// ── Personal ─────────────────────────────────────────────────────────────────

export function Personal() {
  return (
    <section className="section" aria-labelledby="personal-heading">
      <div className="section-head"><h2 id="personal-heading" className="kick">Personal</h2></div>
      <p className="section-updated">updated {PERSONAL.updated}</p>
      <p className="personal-text measure">
        I&rsquo;m still thinking back to our trip to Japan last year&hellip; I&rsquo;ve been
        learning the language for a bit now and hope to go back in November, this time as a
        family.
      </p>
      <p className="personal-text measure">
         In the same spirit, my sister recently gifted me{' '}
        <a href="https://www.scorpio-verlag.de/Buecher/579/DerJapanischeGarten.html"
          target="_blank" rel="noreferrer">Der Japanische Garten</a>, a quiet story about
        ikigai. It&rsquo;s good to be reading again, even if it&rsquo;s just a small book.
      </p>
      <p className="personal-text measure">
        And between all of it, I finally made Broccoli Casserole again this
        week! One of my partner&rsquo;s favorites.
      </p>
      <p className="personal-text personal-aside measure">
        (I don&rsquo;t want to brag, but it slapped)
      </p>
    </section>
  );
}

// ── Projects ─────────────────────────────────────────────────────────────────

export function Projects() {
  return (
    <section className="section" aria-labelledby="projects-heading">
      <div className="section-head"><h2 id="projects-heading" className="kick">Projects</h2></div>
      <RowList>
        {PROJECTS.map(p => (
          <ProjRow key={p.href} title={p.title} desc={p.desc} meta={p.meta} href={p.href} />
        ))}
      </RowList>
    </section>
  );
}

// ── Experience ───────────────────────────────────────────────────────────────

export function Experience() {
  const [openIdx, setOpenIdx] = React.useState(0);
  const toggle = (i: number) => setOpenIdx(cur => (cur === i ? -1 : i));

  return (
    <section className="section" aria-labelledby="experience-heading">
      <div className="section-head"><h2 id="experience-heading" className="kick">Experience</h2></div>
      <RowList>
        {EXPERIENCE.map((e, i) => (
          <ExpRow key={`${e.co}-${e.meta}`} role={e.role} co={e.co} meta={e.meta}
            open={openIdx === i} onToggle={() => toggle(i)}>
            <p>{e.summary}</p>
          </ExpRow>
        ))}
      </RowList>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────────────────────────

// Public sitekey for the Friendly Captcha widget. When unset (e.g. local dev
// without secrets) the captcha is skipped on both client and server.
const FRC_SITEKEY = import.meta.env.PUBLIC_FRIENDLY_CAPTCHA_SITEKEY as string | undefined;
const NOTE_MAX = 5000; // keep in sync with MAX_LEN in src/pages/api/contact.ts

export function Contact() {
  const [note, setNote] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [revealed, setRevealed] = React.useState(false);
  const [captcha, setCaptcha] = React.useState('');
  const [captchaFailed, setCaptchaFailed] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState('');

  const CAPTCHA_WAIT = 'Hang on, finishing the bot check...';
  const CAPTCHA_FAILED = 'The bot check could not load. Please reload the page and try again.';
  const UNCONFIRMED = 'Could not confirm that your note arrived. You can send it again to be sure.';

  const emailRef = React.useRef<HTMLInputElement>(null);
  const captchaRef = React.useRef<HTMLDivElement>(null);
  const widgetRef = React.useRef<WidgetHandle | null>(null);
  const solvedRef = React.useRef(false);

  // Mount the Friendly Captcha widget once the extra fields are revealed.
  // Loaded lazily so the SDK never runs during server-side rendering.
  React.useEffect(() => {
    if (!revealed || !FRC_SITEKEY || !captchaRef.current) return;
    let cancelled = false;
    import('@friendlycaptcha/sdk')
      .then(({ FriendlyCaptchaSDK }) => {
        if (cancelled || !captchaRef.current) return;
        const sdk = new FriendlyCaptchaSDK();
        const w = sdk.createWidget({
          element: captchaRef.current,
          sitekey: FRC_SITEKEY,
          startMode: 'auto',
        });
        widgetRef.current = w;
        w.addEventListener('frc:widget.complete', e => { solvedRef.current = true; setCaptcha(e.detail.response); setCaptchaFailed(false); });
        w.addEventListener('frc:widget.error', () => { setCaptcha(''); setCaptchaFailed(true); });
        w.addEventListener('frc:widget.expire', () => setCaptcha(''));
        w.addEventListener('frc:widget.reset', () => { setCaptcha(''); setCaptchaFailed(false); });
      })
      // The SDK chunk itself failed to load (offline / blocked). Surface it so
      // the user isn't stuck staring at a "finishing the bot check" message.
      .catch(() => { if (!cancelled) setCaptchaFailed(true); });
    return () => { cancelled = true; widgetRef.current?.destroy(); widgetRef.current = null; };
  }, [revealed]);

  // Reveal the optional reply-to field (and captcha) below the textarea.
  const reveal = () => {
    if (!note.trim()) return;
    setRevealed(true);
    requestAnimationFrame(() => emailRef.current?.focus());
  };

  const submit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = note.trim();
    if (!trimmed || sending) return;
    if (FRC_SITEKEY && !captcha) {
      // An expired widget sits idle, and one that worked before can error while
      // offline: restart both. One that never worked may not have loaded at all,
      // so waiting for it could last forever.
      const state = widgetRef.current?.getState();
      const restart = state === 'expired' || (state === 'error' && solvedRef.current);
      if (restart) widgetRef.current?.reset();
      setError(captchaFailed && !restart ? CAPTCHA_FAILED : CAPTCHA_WAIT);
      return;
    }
    setSending(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          note: trimmed,
          email: email.trim() || undefined,
          frcCaptchaResponse: captcha || undefined,
        }),
      }).catch(() => { throw new Error(UNCONFIRMED); });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        // A 5xx without the API's own body comes from the platform (e.g. a
        // timeout), which can happen after the note was already delivered.
        throw new Error(data?.error ?? (res.status >= 500 ? UNCONFIRMED : 'Something went wrong.'));
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      // Tokens are single-use and the server may have spent this one, so a retry
      // needs a fresh one. In 'auto' start mode a reset also starts solving again.
      widgetRef.current?.reset();
    } finally {
      setSending(false);
    }
  };

  // Keep the captcha messages from lingering: once the token resolves,
  // clear them; if the widget errored, swap it for the failure note. Never
  // auto-sends - the visitor stays in control and clicks Send when ready.
  React.useEffect(() => {
    if (captcha) setError(prev => (prev === CAPTCHA_WAIT || prev === CAPTCHA_FAILED ? '' : prev));
    else if (captchaFailed) setError(prev => (prev === CAPTCHA_WAIT ? CAPTCHA_FAILED : prev));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [captcha, captchaFailed]);

  // First Enter reveals the optional reply-to field; a second one sends.
  const onNoteKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!revealed) reveal();
      else submit();
    }
  };

  const onEmailKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); submit(); }
  };

  return (
    <section className="section contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="sr-only">Contact</h2>
      <div className="measure">
        {sent ? (
          <p className="contact-done">Thanks - your note is on its way.</p>
        ) : (
          <form className="note-form" onSubmit={submit}>
            <label className="note-label" htmlFor="note">Leave me a note</label>
            <textarea
              id="note" className="note-field" rows={3} value={note}
              maxLength={NOTE_MAX} disabled={sending}
              onChange={e => setNote(e.target.value)} onKeyDown={onNoteKey} />
            {revealed && (
              <>
                <input
                  ref={emailRef} id="note-email" className="note-name" type="email"
                  placeholder="Your email (optional)" value={email} disabled={sending}
                  onChange={e => setEmail(e.target.value)} onKeyDown={onEmailKey} />
                {FRC_SITEKEY && <div ref={captchaRef} className="note-captcha" />}
              </>
            )}
            <div className="note-row">
              <button
                type={revealed ? 'submit' : 'button'}
                className="note-send"
                disabled={sending || !note.trim()}
                // Revealing turns this into a submit button during its own click;
                // without preventDefault the browser would then submit the form.
                onClick={revealed ? undefined : e => { e.preventDefault(); reveal(); }}>
                {sending ? 'Sending…' : revealed ? 'Send' : 'Continue'}
              </button>
              {error && <span className="note-hint" role="alert">{error}</span>}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

// ── Home ─────────────────────────────────────────────────────────────────────

interface HomeProps {
  heroStyle: string;
}

export function Home({ heroStyle }: HomeProps) {
  return (
    <div className="page wrap">
      <div className="home">
        <Rail />
        <div className="home-main">
          <h1 className="sr-only">Johannes Homeier - product engineer and tech lead based in Regensburg, Germany</h1>
          <div className="measure intro">
            <p className="lead">
              <Greeting lang="en" />, I&rsquo;m Johannes - a product engineer and tech lead based in Regensburg, Germany.
              I&rsquo;ve spent the last 13 years building software, shaping interfaces, and
              leading small teams.
            </p>
            <p className="lead">
              I studied Media Informatics &amp; Information Science with a strong focus on Human-Computer Interaction (HCI) and usability engineering.
              I see myself as someone who bridges user needs, design and engineering rather than pick a side.
            </p>
            <p className="lead">I care about the details most people skip.</p>
            <Signature />
          </div>
          <Hero style={heroStyle || 'whitespace'} />
          <Projects />
          <Experience />
          <Personal />
          <Contact />
        </div>
      </div>
    </div>
  );
}
