import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft, Upload, Mic, Square, RotateCcw, Camera, Video, VideoOff } from 'lucide-react';

import Seo from '../../components/seo';
import { cn } from '../../lib/cn';
import { useFaceCloud } from './useFaceCloud';
import { useSpeech } from './useSpeech';
import { useCamera } from './useCamera';

const CODENAME = 'JV';

// Anel HUD da referencia: circulos concentricos tracejados + coroa de ticks
// radiais com comprimentos pseudo-aleatorios (deterministicos por indice).
const TickRing = () => {
  const ticks = useMemo(
    () =>
      Array.from({ length: 144 }, (_, i) => {
        const angle = (i / 144) * Math.PI * 2;
        const len = 4 + ((i * 37) % 23) * 0.7 + (i % 9 === 0 ? 8 : 0);
        const r1 = 204;
        const r2 = r1 + len;
        return {
          x1: Math.cos(angle) * r1,
          y1: Math.sin(angle) * r1,
          x2: Math.cos(angle) * r2,
          y2: Math.sin(angle) * r2,
          bright: i % 9 === 0,
          magenta: i % 5 === 0,
        };
      }),
    [],
  );

  return (
    <svg
      viewBox="-250 -250 500 500"
      className="pointer-events-none absolute left-1/2 top-1/2 h-[82vmin] w-[82vmin] -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <g className="animate-[spin_70s_linear_infinite]" style={{ transformOrigin: '0 0' }}>
        {ticks.map((tick, i) => (
          <line
            key={i}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={tick.magenta ? '#e935a8' : '#37c9e8'}
            strokeWidth={tick.bright ? 1.4 : 0.7}
            opacity={tick.bright ? 0.7 : 0.28}
          />
        ))}
      </g>
      <g className="animate-[spin_45s_linear_infinite_reverse]" style={{ transformOrigin: '0 0' }}>
        <circle r="188" fill="none" stroke="#37c9e8" strokeWidth="0.8" opacity="0.35" strokeDasharray="4 14" />
        <circle r="172" fill="none" stroke="#e935a8" strokeWidth="0.6" opacity="0.3" strokeDasharray="1 10" />
      </g>
      <circle r="198" fill="none" stroke="#37c9e8" strokeWidth="0.5" opacity="0.25" />
      <circle r="150" fill="none" stroke="#8a5cf6" strokeWidth="0.5" opacity="0.2" strokeDasharray="60 24" />
      <g className="animate-[spin_28s_linear_infinite]" style={{ transformOrigin: '0 0' }}>
        <path
          d="M 0 -160 A 160 160 0 0 1 113 -113"
          fill="none"
          stroke="#e935a8"
          strokeWidth="1.6"
          opacity="0.6"
        />
        <path
          d="M 0 160 A 160 160 0 0 1 -113 113"
          fill="none"
          stroke="#37c9e8"
          strokeWidth="1.6"
          opacity="0.5"
        />
      </g>
    </svg>
  );
};

const StatBar = ({ value, wide }) => (
  <div
    className={cn('h-[5px] overflow-hidden rounded-sm bg-fuchsia-500/10', wide ? 'w-40' : 'w-28')}
  >
    <div
      className="h-full rounded-sm bg-gradient-to-r from-fuchsia-500 to-pink-400 shadow-[0_0_8px_rgba(233,53,168,0.8)] transition-all duration-700"
      style={{ width: `${value}%` }}
    />
  </div>
);

const MENU_ITEMS = ['SCAN', 'MESH', 'VOICE', 'SYNC', 'FEED', 'CORE'];

const iconButtonClass =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-cyan-400/25 bg-white/[0.02] text-cyan-200/80 transition hover:border-cyan-300/70 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-300';

const AvatarLab = () => {
  const { t } = useTranslation();
  const [photoUrl, setPhotoUrl] = useState(null);
  const [text, setText] = useState('');
  const [imageError, setImageError] = useState(false);
  const sourceVersion = useRef(0);
  const fileInputRef = useRef(null);

  const { supported, failed, voices, voiceURI, setVoiceURI, speaking, level, speak, cancel } =
    useSpeech();
  const { containerRef, canvasHostRef, setVideoSource, clearVideo, faceStatus } =
    useFaceCloud(photoUrl, { speaking, level });
  const camera = useCamera();
  const { active: liveMode, error: cameraError, stop, videoRef } = camera;

  useEffect(() => () => { sourceVersion.current++; }, []);

  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  useEffect(() => {
    if (liveMode) setVideoSource(videoRef.current);
    if (cameraError === 'ended') clearVideo();
  }, [liveMode, cameraError, videoRef, setVideoSource, clearVideo]);

  useEffect(() => {
    if (faceStatus === 'graphics' || (faceStatus === 'error' && liveMode)) stop();
  }, [faceStatus, liveMode, stop]);

  const graphicsUnavailable = faceStatus === 'graphics';

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const request = ++sourceVersion.current;
    if (!file.type.startsWith('image/')) {
      setImageError(true);
      return;
    }
    const image = new Image();
    image.src = URL.createObjectURL(file);
    try {
      await image.decode();
      if (request !== sourceVersion.current) {
        URL.revokeObjectURL(image.src);
        return;
      }
      stop();
      setImageError(false);
      setPhotoUrl(image.src);
    } catch {
      URL.revokeObjectURL(image.src);
      if (request === sourceVersion.current) setImageError(true);
    }
  };

  const handleReset = () => {
    sourceVersion.current++;
    stop();
    clearVideo();
    setPhotoUrl(null);
    setImageError(false);
  };

  const handleStartLive = async () => {
    sourceVersion.current++;
    setImageError(false);
    if (await camera.start()) setPhotoUrl(null);
  };

  const handleCapturePhoto = async () => {
    sourceVersion.current++;
    const url = await camera.capturePhoto();
    if (url) {
      stop();
      setImageError(false);
      setPhotoUrl(url);
    }
  };

  const handleSpeak = () => speak(text);

  const handleTextKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (text.trim()) speak(text);
    }
  };

  const ptVoices = useMemo(
    () => voices.filter((v) => v.lang?.toLowerCase().startsWith('pt')),
    [voices],
  );
  const otherVoices = useMemo(
    () => voices.filter((v) => !v.lang?.toLowerCase().startsWith('pt')),
    [voices],
  );

  const hasSource = Boolean(photoUrl) || liveMode;
  const faceFound = faceStatus === 'found';
  const error = faceStatus === 'graphics' ? t('tools.graphics')
    : imageError ? t('tools.image')
    : cameraError ? t('avatarLab.cameraDenied')
    : failed ? t('tools.voice')
    : !camera.supported && !photoUrl ? t('tools.noCamera')
    : null;
  const statusText =
    faceStatus === 'detecting'
      ? t('avatarLab.statusScanning')
      : faceStatus === 'notFound'
        ? t('avatarLab.statusNoFace')
        : faceStatus === 'error'
          ? t('avatarLab.statusError')
          : faceFound
            ? liveMode
              ? t('avatarLab.statusLive')
              : t('avatarLab.statusOnline')
            : t('avatarLab.statusIdle');

  return (
    <>
      <Seo
        title={t('seo.avatarLabTitle')}
        description={t('seo.avatarLabDescription')}
        canonical="/avatar-lab"
        robots="noindex,follow"
      />

      <main
        ref={containerRef}
        className="relative h-dvh min-h-[36rem] overflow-hidden bg-[#0b0518] font-terminal text-cyan-100"
      >
        <h1 className="sr-only">{t('avatarLab.title')}</h1>
        {/* fundo: brilhos roxos + grade + vinheta */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(88,40,190,0.32)_0%,rgba(20,8,44,0.1)_55%,transparent_75%)]" />
        <div className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-indigo-700/20 blur-[120px]" />
        <div className="pointer-events-none absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-fuchsia-700/20 blur-[120px]" />
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-[0.12]" />

        {/* anel HUD atras da cabeca */}
        <TickRing />

        {/* nuvem de pontos (three.js) */}
        <div
          ref={canvasHostRef}
          className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full"
        />

        {/* vinheta por cima do canvas */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(6,2,14,0.9)_100%)]" />

        {/* moldura da tela */}
        <div className="pointer-events-none absolute inset-3 border border-fuchsia-500/25 sm:inset-5">
          <span className="absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-fuchsia-400/80" />
          <span className="absolute -right-px -top-px h-4 w-4 border-r-2 border-t-2 border-fuchsia-400/80" />
          <span className="absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-fuchsia-400/80" />
          <span className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-fuchsia-400/80" />
        </div>

        <Link to="/" className="absolute left-6 top-6 z-10 inline-flex min-h-11 items-center gap-2 rounded-md border border-cyan-300/40 bg-[#160a2e] px-3 text-lg text-cyan-100 sm:left-8 sm:top-8">
          <ArrowLeft size={17} aria-hidden />{t('menu.home')}
        </Link>

        {/* codinome no topo direito */}
        <div className="pointer-events-none absolute right-8 top-8 select-none text-2xl tracking-[0.7em] text-fuchsia-400/90 drop-shadow-[0_0_10px_rgba(233,53,168,0.7)] sm:text-3xl">
          {CODENAME}
        </div>

        {/* logo estilizado a esquerda, como a marca da referencia */}
        <div className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 select-none md:block">
          <div className="mb-1 flex items-center gap-2 text-[10px] tracking-[0.5em] text-fuchsia-300/60">
            <span className="h-px w-8 bg-fuchsia-400/50" />
            <span>{'▲▲'}</span>
            <span className="h-px w-8 bg-fuchsia-400/50" />
          </div>
          <div className="relative text-4xl uppercase tracking-[0.12em] text-fuchsia-400 drop-shadow-[0_0_14px_rgba(233,53,168,0.8)]">
            <span aria-hidden="true" className="absolute inset-0 translate-x-[2px] text-cyan-300/60 animate-glitch-1">
              Avatar
            </span>
            <span aria-hidden="true" className="absolute inset-0 -translate-x-[2px] text-fuchsia-300/60 animate-glitch-2">
              Avatar
            </span>
            Avatar
          </div>
          <div className="relative -mt-1 text-4xl uppercase tracking-[0.3em] text-fuchsia-400 drop-shadow-[0_0_14px_rgba(233,53,168,0.8)]">
            Lab
          </div>
          <div className="mt-1 flex items-center gap-2 text-[10px] tracking-[0.5em] text-fuchsia-300/60">
            <span className="h-px w-14 bg-fuchsia-400/50" />
            <span>{'◆'}</span>
            <span className="h-px w-14 bg-fuchsia-400/50" />
          </div>
        </div>

        {/* status no canto superior esquerdo interno */}
        <div role="status" className="pointer-events-none absolute left-7 top-20 text-base uppercase tracking-widest text-cyan-200 sm:left-40 sm:top-11">
          {camera.pending ? t('tools.camera') : statusText}
          <span className="ml-1 inline-block h-3 w-[6px] translate-y-[2px] bg-cyan-300/80 animate-blink" />
        </div>

        {/* barras de status inferior esquerdo */}
        <div className="pointer-events-none absolute bottom-44 lg:bottom-28 left-8 hidden flex-col gap-2 sm:flex">
          <StatBar wide value={faceFound ? 100 : hasSource ? 55 : 8} />
          <StatBar value={speaking ? Math.round(level * 100) : 6} />
          <StatBar wide value={faceFound ? 92 : 15} />
          <div className="mt-1 text-[10px] tracking-[0.4em] text-fuchsia-200">
            {CODENAME}.SYS {speaking ? `// ${t('avatarLab.statusSpeaking')}` : ''}
          </div>
        </div>

        {/* menu de pontos + orbe a direita */}
        <div className="pointer-events-none absolute bottom-44 lg:bottom-28 right-8 hidden items-end gap-6 sm:flex">
          <div className="flex flex-col gap-1.5 text-[10px] tracking-[0.3em] text-cyan-200">
            {MENU_ITEMS.map((item, i) => (
              <div key={item} className="flex items-center gap-2">
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    i % 2 === 0 ? 'bg-fuchsia-400/80' : 'bg-cyan-300/70',
                  )}
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="relative mb-1 h-10 w-10">
            <div className="absolute inset-0 rounded-full bg-fuchsia-500/80 blur-md" />
            <div className="absolute inset-2 rounded-full bg-pink-300/90" />
          </div>
        </div>

        {/* aviso quando nao ha fonte */}
        {!hasSource && !error && !camera.pending && (
          <div className="pointer-events-none absolute inset-x-0 bottom-44 sm:bottom-36 lg:bottom-28 flex justify-center px-6 text-center">
            <p className="max-w-md rounded-md bg-[#0b0518]/85 p-2 text-lg leading-snug text-cyan-100">
              {t('avatarLab.emptyState')}
            </p>
          </div>
        )}

        {/* video oculto usado como fonte da camera */}
        <video
          ref={camera.videoRef}
          muted
          playsInline
          className="pointer-events-none absolute h-px w-px opacity-0"
        />

        {/* faixa de controles */}
        <div className="absolute inset-x-0 bottom-4 z-20 flex flex-col items-center gap-2 px-4 sm:bottom-7">
          {error && <p role="alert" className="max-w-md rounded-md bg-[#160a2e] px-4 py-2 text-center text-lg leading-tight text-pink-200">{error}</p>}
          <div className="flex w-full max-w-3xl flex-wrap items-center gap-2 rounded-xl border border-fuchsia-500/25 bg-[#160a2e]/85 p-2.5 backdrop-blur-md">
            <input
              ref={fileInputRef}
              disabled={graphicsUnavailable}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
              id="avatar-lab-file"
            />
            <button disabled={graphicsUnavailable} type="button" className={cn(iconButtonClass, 'w-auto gap-2 px-3 disabled:cursor-not-allowed disabled:opacity-50')} onClick={() => fileInputRef.current?.click()} title={t('avatarLab.uploadButton')}>
              <Upload className="h-4 w-4" aria-hidden />{t('avatarLab.uploadLabel')}
            </button>

            {camera.supported && (
              <button type="button" disabled={graphicsUnavailable} onClick={liveMode || camera.pending ? handleReset : handleStartLive}
                className={iconButtonClass}
                title={t(liveMode || camera.pending ? 'avatarLab.stopCameraButton' : 'avatarLab.cameraButton')}>
                {liveMode || camera.pending ? <VideoOff size={18} aria-hidden /> : <Video size={18} aria-hidden />}
              </button>
            )}
            {liveMode && (
              <button type="button" onClick={handleCapturePhoto} className={iconButtonClass} title={t('avatarLab.snapshotButton')}>
                <Camera className="h-4 w-4" aria-hidden />
              </button>
            )}
            {photoUrl && (
              <button type="button" onClick={handleReset} className={iconButtonClass} title={t('avatarLab.resetButton')}>
                <RotateCcw className="h-4 w-4" />
              </button>
            )}

            {supported ? (
              <>
                <select
                  value={voiceURI}
                  onChange={(event) => setVoiceURI(event.target.value)}
                  className="h-11 min-w-0 flex-1 font-sans md:max-w-[140px] md:flex-none rounded-md border border-cyan-400/25 bg-black/40 px-2 text-xs text-cyan-100 outline-none focus:border-cyan-300/70"
                  aria-label={t('avatarLab.voiceLabel')}
                >
                  {!voices.length && <option value="">{t('avatarLab.voiceLabel')}</option>}
                  {ptVoices.length > 0 && (
                    <optgroup label="PT">
                      {ptVoices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name}
                        </option>
                      ))}
                    </optgroup>
                  )}
                  {otherVoices.length > 0 && (
                    <optgroup label={t('avatarLab.otherVoices')}>
                      {otherVoices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name} ({v.lang})
                        </option>
                      ))}
                    </optgroup>
                  )}
                </select>

                <div className="flex w-full items-center gap-2 md:w-auto md:flex-1">
                  <input
                    type="text"
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    onKeyDown={handleTextKeyDown}
                    aria-label={t('avatarLab.textPlaceholder')}
                    placeholder={t('avatarLab.textPlaceholder')}
                    className="h-11 min-w-0 flex-1 rounded-md border border-cyan-400/25 bg-black/40 px-3 font-sans text-base text-cyan-100 outline-none placeholder:text-cyan-100/75 focus:border-cyan-300/70"
                  />
                  <button
                    type="button"
                    onClick={speaking ? cancel : handleSpeak}
                    disabled={!speaking && !text.trim()}
                    className="flex h-11 items-center gap-2 rounded-md bg-fuchsia-800 px-3 text-base uppercase tracking-wider text-white transition hover:brightness-110 disabled:opacity-50"
                  >
                    {speaking ? <Square size={16} aria-hidden /> : <Mic size={16} aria-hidden />}
                    {t(speaking ? 'avatarLab.stopButton' : 'avatarLab.speakButton')}
                  </button>
                </div>
              </>
            ) : (
              <p className="px-2 text-xs text-fuchsia-300/70">{t('avatarLab.unsupported')}</p>
            )}
          </div>
        </div>
      </main>
    </>
  );
};

export default AvatarLab;
