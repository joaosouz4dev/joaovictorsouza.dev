import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Pause, Play } from 'lucide-react';
import Seo from '../../components/seo';

const Matrix = () => {
  const { t } = useTranslation();
  const canvasRef = useRef(null);
  const [fps, setFps] = useState(60);
  const [color, setColor] = useState('#00ff00');
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hidden, setHidden] = useState(false);
  const columns = useRef([]);

  useEffect(() => {
    const toggle = (event) => {
      if (event.key === 'h' && !event.repeat && !event.ctrlKey && !event.altKey && !event.metaKey) {
        setHidden((current) => !current);
      }
      if (event.key === 'Escape') setHidden(false);
    };
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const stopMotion = () => { if (preference.matches) setPaused(true); };
    window.addEventListener('keydown', toggle);
    preference.addEventListener('change', stopMotion);
    return () => {
      window.removeEventListener('keydown', toggle);
      preference.removeEventListener('change', stopMotion);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const draw = () => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = color;
      columns.current.forEach((y, i) => {
        ctx.fillText('0123456789ABCDEF'[Math.floor(Math.random() * 16)], i * 10, y);
        columns.current[i] = y >= canvas.height || y >= 10000 * Math.random() ? 0 : y + 10;
      });
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns.current = Array.from({ length: Math.ceil(canvas.width / 10) }, () => Math.random() * canvas.height);
      for (let i = 0; i < 24; i++) draw();
    };
    if (!columns.current.length) resize();
    // Recolor the existing trails without moving them while paused.
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'source-over';

    let timer;
    const sync = () => {
      window.clearInterval(timer);
      if (!paused && !document.hidden) timer = window.setInterval(draw, 1000 / fps);
    };
    sync();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [color, fps, paused]);

  return (
    <main className="fixed inset-0 bg-black font-mono text-sm text-green-100">
      <Seo title={t('seo.matrixTitle')} description={t('seo.matrixDescription')} canonical="/matrix" robots="noindex,follow" />
      <h1 className="sr-only">Matrix</h1>
      <canvas id="canvas" ref={canvasRef} aria-hidden="true" className="absolute inset-0" onClick={() => setHidden(false)} />
      {!hidden && (
        <div className="relative mx-auto mt-4 flex w-fit max-w-[96vw] flex-wrap items-center justify-center gap-3 rounded-xl border border-green-300/40 bg-black/95 px-3 py-1">
          <Link className="flex min-h-11 items-center gap-2" to="/"><ArrowLeft size={16} aria-hidden />{t('menu.home')}</Link>
          <button className="flex min-h-11 items-center gap-2 text-green-300" onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
            {t(paused ? 'tools.play' : 'tools.pause')}
          </button>
          <label className="flex min-h-11 items-center gap-2">
            <input className="h-8 w-28 accent-green-300" type="range" min="1" max="120" value={fps} onChange={(e) => setFps(Number(e.target.value))} />
            <span className="w-[7ch] text-right">{fps} FPS</span>
          </label>
          <input type="color" aria-label={t('tools.color')} className="h-10 w-10 cursor-pointer" value={color} onChange={(e) => setColor(e.target.value)} />
        </div>
      )}
    </main>
  );
};

export default Matrix;
