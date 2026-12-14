import { useCallback, useEffect, useRef, useState } from 'react';

// Encapsula a Web Speech API (speechSynthesis) com selecao de voz PT-BR e um
// nivel de "energia" 0..1 que a UI usa pra animar o avatar enquanto fala.
export function useSpeech() {
  const [voices, setVoices] = useState([]);
  const [voiceURI, setVoiceURI] = useState('');
  const currentSpeech = useRef(null);
  const [failed, setFailed] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [level, setLevel] = useState(0);
  const levelRafRef = useRef(null);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    if (!supported) return undefined;

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
      setVoiceURI((current) => {
        if (current) return current;
        const ptVoice = list.find((v) => v.lang?.toLowerCase().startsWith('pt'));
        return (ptVoice || list[0])?.voiceURI || '';
      });
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
  }, [supported]);

  const animateLevel = useCallback(() => {
    // envelope suave: interpola entre alvos aleatorios em vez de saltar,
    // imitando o ritmo de silabas sem tremer
    let current = 0.4;
    let target = 0.6;
    let sinceTarget = 0;
    const tick = () => {
      sinceTarget += 60;
      if (sinceTarget >= 160) {
        sinceTarget = 0;
        target = Math.random() < 0.18 ? 0.12 : 0.35 + Math.random() * 0.65;
      }
      current += (target - current) * 0.4;
      setLevel(current);
      levelRafRef.current = setTimeout(tick, 60);
    };
    tick();
  }, []);

  const stopLevelAnimation = useCallback(() => {
    if (levelRafRef.current) clearTimeout(levelRafRef.current);
    levelRafRef.current = null;
    setLevel(0);
  }, []);

  const speak = useCallback(
    (text) => {
      if (!supported || !text?.trim()) return;

      currentSpeech.current = null;
      window.speechSynthesis.cancel();
      stopLevelAnimation();
      setFailed(false);

      const utterance = new SpeechSynthesisUtterance(text);
      currentSpeech.current = utterance;
      const voice = voices.find((v) => v.voiceURI === voiceURI);
      if (voice) utterance.voice = voice;
      utterance.rate = 1;
      utterance.pitch = 1;

      utterance.onstart = () => {
        if (currentSpeech.current !== utterance) return;
        setSpeaking(true);
        animateLevel();
      };
      utterance.onend = utterance.onerror = (event) => {
        if (currentSpeech.current !== utterance) return;
        currentSpeech.current = null;
        setFailed(event.type === 'error');
        setSpeaking(false);
        stopLevelAnimation();
      };

      window.speechSynthesis.speak(utterance);
    },
    [supported, voices, voiceURI, animateLevel, stopLevelAnimation],
  );

  const cancel = useCallback(() => {
    if (!supported || !currentSpeech.current) return;
    currentSpeech.current = null;
    window.speechSynthesis.cancel();
    setSpeaking(false);
    stopLevelAnimation();
  }, [supported, stopLevelAnimation]);

  useEffect(() => cancel, [cancel]);

  return { supported, failed, voices, voiceURI, setVoiceURI, speaking, level, speak, cancel };
}
