import { useEffect, useRef, useState } from 'react';

interface VideoPlayerProps {
  darkMode: boolean;
}

export default function VideoPlayer({ darkMode }: VideoPlayerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className={`rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className={`p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Смотреть онлайн
          </h3>

          <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
            <iframe
              ref={iframeRef}
              src="https://api.delivembd.ws/embed/movie/634"
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="SpongeBob Movie Player"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
