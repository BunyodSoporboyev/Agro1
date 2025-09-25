import React, { createContext, useContext, useState } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  uz: {
    // Navigation
    'nav.dashboard': 'Boshqaruv paneli',
    'nav.monitoring': 'Monitoring',
    'nav.advisor': 'AI Maslahatchi',
    'nav.market': 'Bozor',
    'nav.payments': 'To\'lovlar',
    'nav.finance': 'Moliya',
    'nav.logout': 'Chiqish',
    
    // Common
    'common.loading': 'Yuklanmoqda...',
    'common.save': 'Saqlash',
    'common.cancel': 'Bekor qilish',
    'common.submit': 'Yuborish',
    'common.edit': 'Tahrirlash',
    'common.delete': 'O\'chirish',
    'common.view': 'Ko\'rish',
    'common.add': 'Qo\'shish',
    
    // Auth
    'auth.login': 'Kirish',
    'auth.register': 'Ro\'yxatdan o\'tish',
    'auth.email': 'Elektron pochta',
    'auth.password': 'Parol',
    'auth.name': 'Ism',
    'auth.phone': 'Telefon',
    'auth.location': 'Joylashuv',
    
    // Dashboard
    'dashboard.welcome': 'Xush kelibsiz',
    'dashboard.totalCrops': 'Jami ekinlar',
    'dashboard.activeOffers': 'Faol takliflar',
    'dashboard.recentActivity': 'So\'nggi harakatlar',
    
    // Monitoring
    'monitoring.title': 'Ekin Monitoring',
    'monitoring.addCrop': 'Yangi ekin qo\'shish',
    'monitoring.cropName': 'Ekin nomi',
    'monitoring.variety': 'Turi',
    'monitoring.plantingDate': 'Ekish sanasi',
    'monitoring.area': 'Maydon (gektar)',
    'monitoring.healthStatus': 'Sog\'liq holati',
    
    // Market
    'market.title': 'Bozor',
    'market.addOffer': 'Yangi taklif',
    'market.cropType': 'Ekin turi',
    'market.quantity': 'Miqdor',
    'market.price': 'Narx',
    
    // Advisor
    'advisor.title': 'AI Maslahatchi',
    'advisor.askQuestion': 'Savolingizni yozing...',
    
    // Payments
    'payments.title': 'To\'lovlar',
    'payments.makePayment': 'To\'lov qilish',
    'payments.amount': 'Summa',
    'payments.purpose': 'Maqsad'
  },
  ru: {
    // Navigation
    'nav.dashboard': 'Панель управления',
    'nav.monitoring': 'Мониторинг',
    'nav.advisor': 'ИИ Советник',
    'nav.market': 'Рынок',
    'nav.payments': 'Платежи',
    'nav.finance': 'Финансы',
    'nav.logout': 'Выход',
    
    // Common
    'common.loading': 'Загрузка...',
    'common.save': 'Сохранить',
    'common.cancel': 'Отмена',
    'common.submit': 'Отправить',
    'common.edit': 'Редактировать',
    'common.delete': 'Удалить',
    'common.view': 'Просмотр',
    'common.add': 'Добавить',
    
    // Auth
    'auth.login': 'Войти',
    'auth.register': 'Регистрация',
    'auth.email': 'Email',
    'auth.password': 'Пароль',
    'auth.name': 'Имя',
    'auth.phone': 'Телефон',
    'auth.location': 'Местоположение',
    
    // Dashboard
    'dashboard.welcome': 'Добро пожаловать',
    'dashboard.totalCrops': 'Всего культур',
    'dashboard.activeOffers': 'Активные предложения',
    'dashboard.recentActivity': 'Недавняя активность',
    
    // Monitoring
    'monitoring.title': 'Мониторинг культур',
    'monitoring.addCrop': 'Добавить культуру',
    'monitoring.cropName': 'Название культуры',
    'monitoring.variety': 'Сорт',
    'monitoring.plantingDate': 'Дата посадки',
    'monitoring.area': 'Площадь (га)',
    'monitoring.healthStatus': 'Состояние здоровья',
    
    // Market
    'market.title': 'Рынок',
    'market.addOffer': 'Новое предложение',
    'market.cropType': 'Тип культуры',
    'market.quantity': 'Количество',
    'market.price': 'Цена',
    
    // Advisor
    'advisor.title': 'ИИ Советник',
    'advisor.askQuestion': 'Задайте ваш вопрос...',
    
    // Payments
    'payments.title': 'Платежи',
    'payments.makePayment': 'Сделать платеж',
    'payments.amount': 'Сумма',
    'payments.purpose': 'Назначение'
  },
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.monitoring': 'Monitoring',
    'nav.advisor': 'AI Advisor',
    'nav.market': 'Market',
    'nav.payments': 'Payments',
    'nav.finance': 'Finance',
    'nav.logout': 'Logout',
    
    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.submit': 'Submit',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.view': 'View',
    'common.add': 'Add',
    
    // Auth
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.name': 'Name',
    'auth.phone': 'Phone',
    'auth.location': 'Location',
    
    // Dashboard
    'dashboard.welcome': 'Welcome',
    'dashboard.totalCrops': 'Total Crops',
    'dashboard.activeOffers': 'Active Offers',
    'dashboard.recentActivity': 'Recent Activity',
    
    // Monitoring
    'monitoring.title': 'Crop Monitoring',
    'monitoring.addCrop': 'Add New Crop',
    'monitoring.cropName': 'Crop Name',
    'monitoring.variety': 'Variety',
    'monitoring.plantingDate': 'Planting Date',
    'monitoring.area': 'Area (hectares)',
    'monitoring.healthStatus': 'Health Status',
    
    // Market
    'market.title': 'Market',
    'market.addOffer': 'New Offer',
    'market.cropType': 'Crop Type',
    'market.quantity': 'Quantity',
    'market.price': 'Price',
    
    // Advisor
    'advisor.title': 'AI Advisor',
    'advisor.askQuestion': 'Ask your question...',
    
    // Payments
    'payments.title': 'Payments',
    'payments.makePayment': 'Make Payment',
    'payments.amount': 'Amount',
    'payments.purpose': 'Purpose'
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[Language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};