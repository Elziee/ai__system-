
import React from 'react';
import type { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavLink: React.FC<{
  page: Page;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  children: React.ReactNode;
}> = ({ page, currentPage, setCurrentPage, children }) => {
  const isActive = currentPage === page;
  
  return (
    <button
      onClick={() => setCurrentPage(page)}
      className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 ${isActive ? 'text-primary' : 'text-text-secondary hover:text-primary'}`}
    >
      {children}
      {isActive && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-primary rounded-full"></span>}
    </button>
  );
};

const Logo: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 17.5C6.5 17.5 5 14.5 5 12C5 11.83 5.03 11.67 5.05 11.5C6.3 12.5 8.1 13 10 13C11.9 13 13.7 12.5 15 11.5C14.97 11.67 15 11.83 15 12C15 14.5 13.5 17.5 10 17.5ZM17.94 9.5C16.7 8.5 14.9 8 13 8C11.1 8 9.3 8.5 8.05 9.5C8.03 9.33 8 9.17 8 9C8 6.5 9.5 3.5 13 3.5C16.5 3.5 18 6.5 18 9C18 9.17 17.97 9.33 17.94 9.5Z" fill="currentColor"/>
  </svg>
);


const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-gray-200/50">
      <div className="container mx-auto px-5">
        <nav className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <Logo />
            <span className="text-xl font-bold text-primary">wellai.life</span>
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <NavLink page="home" currentPage={currentPage} setCurrentPage={setCurrentPage}>主頁</NavLink>
            <NavLink page="profile" currentPage={currentPage} setCurrentPage={setCurrentPage}>個人資料</NavLink>
            <NavLink page="food-analysis" currentPage={currentPage} setCurrentPage={setCurrentPage}>食物分析</NavLink>
            <NavLink page="health-data" currentPage={currentPage} setCurrentPage={setCurrentPage}>健康數據</NavLink>
            <NavLink page="history" currentPage={currentPage} setCurrentPage={setCurrentPage}>歷史記錄</NavLink>
            <NavLink page="recommendations" currentPage={currentPage} setCurrentPage={setCurrentPage}>個人化建議</NavLink>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;