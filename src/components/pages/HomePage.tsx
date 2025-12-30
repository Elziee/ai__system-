import React from 'react';
import Button from '../ui/Button';
import { Page } from '../../types';

interface HomePageProps {
  setCurrentPage: (page: Page) => void;
}


const HomePage: React.FC<HomePageProps> = ({ setCurrentPage }) => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-5 animate-fadeIn">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
            您的專屬 AI 營養師
          </h1>
          <p className="text-lg text-text-secondary mb-8">
            歡迎來到 wellai.life！只需拍下您的餐點，AI 就能立即為您分析營養成分。我們提供個人化的飲食建議與健康計畫，助您輕鬆達成健康目標。
          </p>
          <div className="flex justify-center md:justify-start">
             <Button onClick={() => setCurrentPage('food-analysis')} className="px-10 py-4 text-lg">
                開始體驗
             </Button>
          </div>
        </div>
        <div className="p-4 bg-surface rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300">
          <img 
            src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2070&auto=format&fit=crop"
            alt="健康飲食與生活方式"
            className="w-full h-auto rounded-2xl object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;