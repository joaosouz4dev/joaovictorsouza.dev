import { useCallback, useEffect, useRef, useState } from 'react';

// Encapsula getUserMedia: abre a webcam num <video> oculto, permite tirar um
// snapshot (retorna blob URL) ou manter o video ao vivo (retorna o elemento
// <video> pra ser usado como fonte de textura continua).
export function useCamera() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const generation = useRef(0);
  const [pending, setPending] = useState(false);
  const [active, setActive] = useState(false);
  const [error, setError] = useState(null);

  const supported = typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia);

  const stop = useCallback(() => {
    generation.current++;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setActive(false);
    setPending(false);
    setError(null);
  }, []);

  const start = useCallback(async () => {
    if (!supported) return false;
    stop();
    const request = generation.current;
    setPending(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } },
        audio: false,
      });
      const video = videoRef.current;
      if (!video || request !== generation.current) {
        stream.getTracks().forEach((track) => track.stop());
        return false;
      }
      streamRef.current = stream;
      stream.getVideoTracks().forEach((track) => track.addEventListener('ended', () => {
        if (generation.current !== request) return;
        stop();
        setError('ended');
      }, { once: true }));
      video.srcObject = stream;
      await video.play();
      if (generation.current !== request) return false;
      setPending(false);
      setActive(true);
      return true;
    } catch {
      if (generation.current === request) {
        stop();
        setError('denied');
      }
      return false;
    }
  }, [supported, stop]);

  const capturePhoto = useCallback(() => {
    const video = videoRef.current;
    if (!video || video.readyState < video.HAVE_CURRENT_DATA) return null;

    const size = Math.min(video.videoWidth, video.videoHeight);
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const request = generation.current;
    const offsetX = (video.videoWidth - size) / 2;
    const offsetY = (video.videoHeight - size) / 2;
    ctx.translate(size, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, offsetX, offsetY, size, size, 0, 0, size, size);

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob && generation.current === request ? URL.createObjectURL(blob) : null), 'image/png');
    });
  }, []);

  useEffect(() => () => stop(), [stop]);

  return { videoRef, active, pending, error, supported, start, stop, capturePhoto };
}
