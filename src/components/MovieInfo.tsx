import { Film, User, Users } from 'lucide-react';

interface MovieInfoProps {
  movieData: {
    title: string;
    genres: string[];
    description: string;
    director: string;
    cast: string[];
  };
  darkMode: boolean;
}

export default function MovieInfo({ movieData, darkMode }: MovieInfoProps) {
  return (
    <div className="grid md:grid-cols-2 gap-12 items-start">
      <div className="space-y-6">
        <div>
          <h3 className={`text-3xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            О фильме
          </h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {movieData.genres.map((genre, index) => (
              <span
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  darkMode
                    ? 'bg-gray-800 text-gray-300'
                    : 'bg-gray-200 text-gray-700'
                } transition-transform hover:scale-105`}
              >
                {genre}
              </span>
            ))}
          </div>
          <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            {movieData.description}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <div className={`p-6 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-xl transform transition-all hover:scale-105`}>
          <div className="flex items-center gap-3 mb-4">
            <Film className={darkMode ? 'text-yellow-400' : 'text-blue-600'} size={24} />
            <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Режиссер
            </h4>
          </div>
          <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            {movieData.director}
          </p>
        </div>

        <div className={`p-6 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-xl transform transition-all hover:scale-105`}>
          <div className="flex items-center gap-3 mb-4">
            <Users className={darkMode ? 'text-yellow-400' : 'text-blue-600'} size={24} />
            <h4 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              В ролях
            </h4>
          </div>
          <ul className="space-y-2">
            {movieData.cast.map((actor, index) => (
              <li
                key={index}
                className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
              >
                <User size={16} className={darkMode ? 'text-yellow-400' : 'text-blue-600'} />
                {actor}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
