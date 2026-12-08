import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';

export const SPOTIFY_TRACK_URI = 'spotify:track:1j2DzJtbOIZ5aLU4WwiMYP';
export const SPOTIFY_PREVIEW_AUDIO_URL =
  'https://p.scdn.co/mp3-preview/3e8a10cec54fe9aa6040749c21c197408ad1e44a';
export const SONG_START_SECONDS = 19;

interface PlaybackUpdateData {
  position: number;
  duration: number;
  isBuffering: boolean;
  isPaused: boolean;
  playingURI: string;
}

interface SpotifyEmbedController {
  play: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  addListener: (
    event: 'ready' | 'playback_update' | 'playback_started',
    callback: (e: { data: PlaybackUpdateData }) => void
  ) => void;
}

interface SpotifyIFrameAPI {
  createController: (
    element: HTMLElement,
    options: {
      width?: string | number;
      height?: string | number;
      uri: string;
      startAt?: number;
    },
    callback: (controller: SpotifyEmbedController) => void
  ) => void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void;
    SpotifyIframeApi?: SpotifyIFrameAPI;
  }
}

const BackgroundMusicContext = createContext<null>(null);

function configureSpotifyIframe(container: HTMLElement | null) {
  if (!container) return;
  const iframe = container.querySelector('iframe');
  if (iframe) {
    iframe.setAttribute('loading', 'eager');
    iframe.setAttribute(
      'allow',
      'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
    );
  }
}

export function BackgroundMusicProvider({
  revealed,
  children,
}: {
  revealed: boolean;
  children: ReactNode;
}) {
  const mountElRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeSourceRef = useRef<'none' | 'spotify' | 'preview'>('none');
  const isPlayingRef = useRef(false);
  const isReadyRef = useRef(false);
  const hasEndedRef = useRef(false);
  const audioHasSeekedRef = useRef(false);
  const hasSeekedToStartRef = useRef(false);
  const seekAttemptsRef = useRef(0);
  const controllerCreatedRef = useRef(false);

  const ensureAudioStartOffset = useCallback((audio: HTMLAudioElement) => {
    if (audioHasSeekedRef.current) return;
    if (audio.readyState >= 1 && Number.isFinite(audio.duration) && audio.duration > SONG_START_SECONDS) {
      try {
        audio.currentTime = SONG_START_SECONDS;
        audioHasSeekedRef.current = true;
      } catch {
        // Will retry on loadedmetadata / playing
      }
    }
  }, []);

  const startPreviewAudio = useCallback(async (): Promise<boolean> => {
    const audio = audioRef.current;
    if (!audio || hasEndedRef.current) return false;
    if (activeSourceRef.current === 'spotify') return true;
    if (!audio.paused) return true;

    ensureAudioStartOffset(audio);

    try {
      await audio.play();
      const sourceAfterAwait: string = activeSourceRef.current;
      if (sourceAfterAwait === 'spotify') {
        audio.pause();
        return false;
      }
      ensureAudioStartOffset(audio);
      activeSourceRef.current = 'preview';
      isPlayingRef.current = true;
      return true;
    } catch {
      return false;
    }
  }, [ensureAudioStartOffset]);

  const enforceStartOffsetIfNeeded = useCallback(
    (controller: SpotifyEmbedController, posMs: number, isBuffering?: boolean) => {
      if (hasSeekedToStartRef.current) return;
      if (posMs >= (SONG_START_SECONDS - 1) * 1000) {
        hasSeekedToStartRef.current = true;
        return;
      }
      if (isBuffering) return;
      if (seekAttemptsRef.current >= 6) {
        hasSeekedToStartRef.current = true;
        return;
      }
      seekAttemptsRef.current += 1;
      try {
        controller.seek(SONG_START_SECONDS);
      } catch {
        // Ignore transient seek error
      }
    },
    []
  );

  // Initialize headless background HTML5 audio starting from 19s until end (no loop)
  useEffect(() => {
    const audio = new Audio(SPOTIFY_PREVIEW_AUDIO_URL);
    audio.loop = false;
    audio.preload = 'auto';
    audio.volume = 0.85;
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      ensureAudioStartOffset(audio);
    };

    const handlePlaying = () => {
      ensureAudioStartOffset(audio);
    };

    const handleEnded = () => {
      hasEndedRef.current = true;
      isPlayingRef.current = false;
      if (activeSourceRef.current === 'preview') {
        activeSourceRef.current = 'none';
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('ended', handleEnded);

    // Attempt immediate autoplay from 19s when the website opens
    void startPreviewAudio();

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [ensureAudioStartOffset, startPreviewAudio]);

  const initController = useCallback(
    (api: SpotifyIFrameAPI) => {
      const container = mountElRef.current;
      if (!container || controllerCreatedRef.current) return;
      controllerCreatedRef.current = true;

      const host = document.createElement('div');
      container.innerHTML = '';
      container.appendChild(host);

      api.createController(
        host,
        {
          width: 300,
          height: 80,
          uri: SPOTIFY_TRACK_URI,
          startAt: SONG_START_SECONDS,
        },
        (controller) => {
          controllerRef.current = controller;
          configureSpotifyIframe(mountElRef.current);

          controller.addListener('ready', () => {
            isReadyRef.current = true;
            configureSpotifyIframe(mountElRef.current);
            try {
              controller.seek(SONG_START_SECONDS);
              controller.play();
            } catch {
              // Browser autoplay policy may restrict cross-origin play
            }
          });

          controller.addListener('playback_started', (e) => {
            if (audioRef.current && !audioRef.current.paused) {
              audioRef.current.pause();
            }
            activeSourceRef.current = 'spotify';
            isPlayingRef.current = true;
            enforceStartOffsetIfNeeded(controller, e?.data?.position ?? 0, e?.data?.isBuffering);
          });

          controller.addListener('playback_update', (e) => {
            if (!e?.data) return;
            const playing = !e.data.isPaused;
            if (playing) {
              if (audioRef.current && !audioRef.current.paused) {
                audioRef.current.pause();
              }
              activeSourceRef.current = 'spotify';
              isPlayingRef.current = true;
              enforceStartOffsetIfNeeded(controller, e.data.position ?? 0, e.data.isBuffering);
            } else if (activeSourceRef.current === 'spotify') {
              isPlayingRef.current = false;
              if (e.data.duration > 0 && e.data.position >= e.data.duration - 500) {
                hasEndedRef.current = true;
              }
            }
          });
        }
      );

      configureSpotifyIframe(container);
    },
    [enforceStartOffsetIfNeeded]
  );

  const registerMountElement = useCallback(
    (el: HTMLDivElement | null) => {
      mountElRef.current = el;
      if (el && window.SpotifyIframeApi && !controllerCreatedRef.current) {
        initController(window.SpotifyIframeApi);
      }
    },
    [initController]
  );

  // Load Spotify Embed IFrame API script immediately on mount
  useEffect(() => {
    if (window.SpotifyIframeApi) {
      initController(window.SpotifyIframeApi);
      return;
    }

    const previousHandler = window.onSpotifyIframeApiReady;
    window.onSpotifyIframeApiReady = (api: SpotifyIFrameAPI) => {
      window.SpotifyIframeApi = api;
      previousHandler?.(api);
      initController(api);
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://open.spotify.com/embed/iframe-api/v1"]'
    );

    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://open.spotify.com/embed/iframe-api/v1';
      script.async = true;
      document.body.appendChild(script);
    }
  }, [initController]);

  // Retry playback when curtains reveal if not yet playing
  useEffect(() => {
    if (!revealed || isPlayingRef.current || hasEndedRef.current) return;
    void startPreviewAudio();
    if (controllerRef.current && isReadyRef.current) {
      try {
        controllerRef.current.seek(SONG_START_SECONDS);
        controllerRef.current.play();
      } catch {
        // Ignore if browser blocks cross-origin play
      }
    }
  }, [revealed, startPreviewAudio]);

  // Unlock playback immediately on the first interaction anywhere if browser blocked initial autoplay
  useEffect(() => {
    const unlockEvents: Array<keyof WindowEventMap> = [
      'pointerdown',
      'touchstart',
      'touchend',
      'mousedown',
      'keydown',
    ];

    const handleFirstInteraction = () => {
      if (isPlayingRef.current || hasEndedRef.current) return;
      void startPreviewAudio();
      if (controllerRef.current && isReadyRef.current) {
        try {
          controllerRef.current.seek(SONG_START_SECONDS);
          controllerRef.current.play();
        } catch {
          // Ignore blocked cross-origin play
        }
      }
    };

    unlockEvents.forEach((evt) => {
      window.addEventListener(evt, handleFirstInteraction, { capture: true, passive: true });
    });

    return () => {
      unlockEvents.forEach((evt) => {
        window.removeEventListener(evt, handleFirstInteraction, { capture: true });
      });
    };
  }, [startPreviewAudio]);

  return (
    <BackgroundMusicContext.Provider value={null}>
      {children}
      {/* Unoccluded headless background Spotify embed host (non-blocking, no visible buttons) */}
      <div
        ref={registerMountElement}
        aria-hidden="true"
        className="fixed bottom-0 right-0 w-[300px] h-[80px] opacity-[0.01] pointer-events-none overflow-hidden z-20"
      />
    </BackgroundMusicContext.Provider>
  );
}

export function useBackgroundMusic() {
  return useContext(BackgroundMusicContext);
}
