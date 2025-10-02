import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const { t, lang, setLang } = useLanguage();

  const navLinkClasses = ({ isActive }: { isActive: boolean }): string =>
    `px-3 py-1 text-sm rounded-md transition-colors duration-200 ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
    }`;


  return (
    <header className="bg-gray-800 p-4 flex justify-between items-center shadow-md w-full">
      <NavLink to="/" className="text-xl font-bold text-white hover:text-blue-300 transition-colors">
        {t('appName')}
      </NavLink>
      <div className="flex items-center space-x-4">
        <nav>
           <NavLink to="/about" className={navLinkClasses}>
            {t('whatIsThis')}
          </NavLink>
        </nav>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setLang('en')}
            className={`px-3 py-1 text-sm rounded-md transition-colors duration-200 ${
              lang === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLang('ru')}
            className={`px-3 py-1 text-sm rounded-md transition-colors duration-200 ${
              lang === 'ru' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            RU
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;