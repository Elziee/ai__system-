import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-gray-200/50">
      <div className="container mx-auto px-5 py-6 text-center text-text-secondary text-sm">
        <p>&copy; {currentYear} wellai.life. All Rights Reserved.</p>
        <p className="mt-1">此網站提供的所有資訊僅供參考，不能替代專業醫療建議。</p>
      </div>
    </footer>
  );
};

export default Footer;
