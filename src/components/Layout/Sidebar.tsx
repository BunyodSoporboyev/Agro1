import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Activity, 
  MessageSquare, 
  ShoppingCart, 
  CreditCard, 
  Building2 
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Sidebar() {
  const location = useLocation();
  const { t } = useLanguage();

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: t('nav.dashboard') },
    { path: '/monitoring', icon: Activity, label: t('nav.monitoring') },
    { path: '/advisor', icon: MessageSquare, label: t('nav.advisor') },
    { path: '/market', icon: ShoppingCart, label: t('nav.market') },
    { path: '/payments', icon: CreditCard, label: t('nav.payments') },
    { path: '/finance', icon: Building2, label: t('nav.finance') },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white h-full">
      <nav className="mt-8">
        <div className="px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-green-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}