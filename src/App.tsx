import { useEffect, useState, useRef } from 'react';
import { Moon, Sun, Play, Star, Clock, Calendar } from 'lucide-react';
import { getCookie, setCookie } from './utils/cookies';
import MovieInfo from './components/MovieInfo';
import VideoPlayer from './components/VideoPlayer';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [showPlayer, setShowPlayer] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedTheme = getCookie('theme');
    if (savedTheme) {
      setDarkMode(savedTheme === 'dark');
    }
  }, []);

  useEffect(() => {
    setCookie('theme', darkMode ? 'dark' : 'light', 365);
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrolled = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroRef.current.style.opacity = `${1 - scrolled / 800}`;
      }

      if (infoRef.current) {
        const rect = infoRef.current.getBoundingClientRect();
        const inView = rect.top < window.innerHeight * 0.8;
        if (inView) {
          infoRef.current.classList.add('animate-fade-in');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePlayClick = () => {
    setShowPlayer(true);
    setTimeout(() => {
      document.getElementById('player-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const movieData = {
    title: 'Спанч Боб Квадратные штаны',
    originalTitle: 'The SpongeBob SquarePants Movie',
    year: 2004,
    duration: '87 мин',
    rating: 7.2,
    votes: '125K',
    genres: ['Анимация', 'Комедия', 'Приключения', 'Семейный'],
    description: 'Добро пожаловать в Бикини Боттом! Спанч Боб — желтая пористая губка, живущая на дне Тихого океана в городке Бикини Боттом. Он обожает свою работу в ресторане Красти Краб и мечтает стать его управляющим. Когда корона короля Нептуна украдена, подозрение падает на мистера Крабса, и Спанч Боб вместе со своим лучшим другом Патриком отправляется в опасное путешествие, чтобы спасти своего босса и весь подводный мир.',
    director: 'Стивен Хилленберг',
    cast: ['Том Кенни', 'Билл Фагербакке', 'Клэнси Браун', 'Родджер Бампасс']
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${darkMode ? 'bg-gray-900/80' : 'bg-white/80'} backdrop-blur-md border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-yellow-400' : 'text-blue-600'}`}>
            🧽 SpongeBob Cinema
          </h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-800 text-yellow-400' : 'bg-gray-100 text-blue-600'}`}
            title={darkMode ? 'Светлая тема' : 'Темная тема'}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 z-0">
          <img
            src="https://zastavki.gas-kvas.com/uploads/posts/2024-09/zastavki-gas-kvas-com-0edl-p-zastavki-na-rabochii-stol-spanch-bob-2.jpg"
            alt="SpongeBob Movie Poster"
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent' : 'bg-gradient-to-t from-gray-50 via-gray-50/70 to-transparent'}`} />
        </div>

        <div className="relative z-10 text-center px-4 space-y-6 animate-float-in">
          <h2 className={`text-5xl md:text-7xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'} drop-shadow-2xl`}>
            {movieData.title}
          </h2>
          <p className={`text-xl md:text-2xl ${darkMode ? 'text-gray-300' : 'text-gray-700'} drop-shadow-lg`}>
            {movieData.originalTitle}
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${darkMode ? 'bg-yellow-500/20 text-yellow-400' : 'bg-yellow-500/30 text-yellow-700'} backdrop-blur-sm`}>
              <Star size={18} fill="currentColor" />
              <span className="font-bold">{movieData.rating}</span>
              <span className="text-sm opacity-80">({movieData.votes})</span>
            </span>
            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${darkMode ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-500/30 text-blue-700'} backdrop-blur-sm`}>
              <Calendar size={18} />
              {movieData.year}
            </span>
            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${darkMode ? 'bg-purple-500/20 text-purple-400' : 'bg-purple-500/30 text-purple-700'} backdrop-blur-sm`}>
              <Clock size={18} />
              {movieData.duration}
            </span>
          </div>

          <button
            onClick={handlePlayClick}
            className={`group mt-8 px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 active:scale-95 ${darkMode ? 'bg-yellow-500 hover:bg-yellow-400 text-gray-900' : 'bg-blue-600 hover:bg-blue-700 text-white'} shadow-2xl hover:shadow-3xl flex items-center gap-3 mx-auto`}
          >
            <Play size={24} className="group-hover:translate-x-1 transition-transform" fill="currentColor" />
            Смотреть фильм
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className={`w-6 h-10 rounded-full border-2 ${darkMode ? 'border-gray-400' : 'border-gray-600'} flex justify-center p-2`}>
            <div className={`w-1 h-3 rounded-full ${darkMode ? 'bg-gray-400' : 'bg-gray-600'} animate-scroll-indicator`} />
          </div>
        </div>
      </section>

      {/* Movie Info Section */}
      <section ref={infoRef} className="container mx-auto px-4 py-20 opacity-0 transition-opacity duration-1000">
        <MovieInfo movieData={movieData} darkMode={darkMode} />
      </section>

      {/* Video Player Section */}
      {showPlayer && (
        <section id="player-section" className="container mx-auto px-4 py-20">
          <VideoPlayer darkMode={darkMode} />
        </section>
      )}

      {/* Footer */}
      <footer className={`py-8 border-t ${darkMode ? 'border-gray-800 text-gray-400' : 'border-gray-200 text-gray-600'}`}>
        <div className="container mx-auto px-4 text-center">
          <p>© 2024 SpongeBob Cinema. Онлайн кинотеатр</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
