import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

/**
 * Manages optional soft instrumental Indian wedding background music.
 * Supports either a custom audio file in weddingConfig.music.url or
 * a gentle built-in Web Audio API Raga Bhupali-inspired ambient chime melody.
 * Music only starts after explicit user interaction.
 */
export function useBackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const gainRef = useRef(null);
  const timerRef = useRef(null);

  const stopSynth = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (gainRef.current && audioCtxRef.current) {
      try {
        gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.25);
      } catch {
        // ignore cleanup errors
      }
    }
  }, []);

  const startSynth = useCallback(() => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextClass();
      gainRef.current = audioCtxRef.current.createGain();
      gainRef.current.gain.value = 0.08;
      gainRef.current.connect(audioCtxRef.current.destination);
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    gainRef.current.gain.setTargetAtTime(0.08, ctx.currentTime, 0.35);

    // Pentatonic Raga Bhupali notes (Sa, Re, Ga, Pa, Dha, Sa') in Hz
    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0];
    let step = 0;

    const playNote = (freq) => {
      if (!audioCtxRef.current || !gainRef.current) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.35, now + 0.15);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 1.9);

      osc.connect(noteGain);
      noteGain.connect(gainRef.current);

      osc.start(now);
      osc.stop(now + 2.0);
    };

    playNote(notes[0]);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      step = (step + 1) % notes.length;
      playNote(notes[step]);
    }, 1500);
  }, []);

  const startMusic = useCallback(() => {
    if (weddingConfig.music.url) {
      if (!audioRef.current) {
        audioRef.current = new Audio(weddingConfig.music.url);
        audioRef.current.loop = true;
        audioRef.current.volume = 0.35;
      }
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Fallback to built-in gentle synth if external file isn't present
          startSynth();
          setIsPlaying(true);
        });
    } else {
      startSynth();
      setIsPlaying(true);
    }
  }, [startSynth]);

  const pauseMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  }, [stopSynth]);

  const toggleMusic = useCallback(() => {
    if (isPlaying) {
      pauseMusic();
    } else {
      startMusic();
    }
  }, [isPlaying, pauseMusic, startMusic]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopSynth();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopSynth]);

  return { isPlaying, startMusic, pauseMusic, toggleMusic };
}
