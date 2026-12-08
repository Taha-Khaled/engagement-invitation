import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import songUrl from '../assets/song.mp3';

const BackgroundMusicContext = createContext<null>(null);

export function BackgroundMusicProvider({
  revealed,
  children,
}: {
  revealed: boolean;
  children: ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isPlayingRef = useRef(false);
  const hasEndedRef = useRef(false);

  const startAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || hasEndedRef.current || !audio.paused) return;
    void audio.play().catch(() => {
      // Audible autoplay may be blocked until the user interacts with the page.
    });
  }, []);

  useEffect(() => {
    const audio = new Audio(songUrl);
    audio.autoplay = true;
    audio.loop = false;
    audio.preload = 'auto';
    audio.volume = 0.85;
    audioRef.current = audio;

    const handlePlaying = () => {
      isPlayingRef.current = true;
    };
    const handlePause = () => {
      isPlayingRef.current = false;
    };
    const handleEnded = () => {
      hasEndedRef.current = true;
      isPlayingRef.current = false;
    };

    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    startAudio();

    return () => {
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [startAudio]);

  useEffect(() => {
    if (revealed && !isPlayingRef.current) startAudio();
  }, [revealed, startAudio]);

  useEffect(() => {
    const unlockEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'touchstart',
      'touchend',
      'mousedown',
      'keydown',
    ];

    unlockEvents.forEach((event) => {
      window.addEventListener(event, startAudio, { capture: true, passive: true });
    });

    return () => {
      unlockEvents.forEach((event) => {
        window.removeEventListener(event, startAudio, { capture: true });
      });
    };
  }, [startAudio]);

  return (
    <BackgroundMusicContext.Provider value={null}>
      {children}
    </BackgroundMusicContext.Provider>
  );
}

export function useBackgroundMusic() {
  return useContext(BackgroundMusicContext);
}
