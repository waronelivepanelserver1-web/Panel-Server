import { useEffect, useRef, useState } from 'react';
import splashVideo from '../assets/splash.mp4';
import './SplashScreen.css';

export function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  useEffect(() => {
    let fadeTimer: number | undefined;

    const timer = window.setTimeout(() => {
      setFadeOut(true);

      fadeTimer = window.setTimeout(() => {
        setVisible(false);
        onFinishRef.current();
      }, 800);
    }, 5000);

    return () => {
      window.clearTimeout(timer);
      if (fadeTimer !== undefined) {
        window.clearTimeout(fadeTimer);
      }
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`splash-screen ${fadeOut ? 'fade-out' : ''}`} aria-hidden="true">
      <video autoPlay muted playsInline className="splash-video">
        <source src={splashVideo} type="video/mp4" />
      </video>
    </div>
  );
}
