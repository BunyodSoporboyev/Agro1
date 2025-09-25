import React from 'react';
import { Sprout, ShoppingBag, Activity, TrendingUp } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const stats = [
    {
      label: t('dashboard.totalCrops'),
      value: '12',
      icon: Sprout,
      color: 'bg-green-500',
      change: '+2 this month'
    },
    {
      label: t('dashboard.activeOffers'),
      value: '5',
      icon: ShoppingBag,
      color: 'bg-blue-500',
      change: '3 pending'
    },
    {
      label: 'Revenue',
      value: '$2,840',
      icon: TrendingUp,
      color: 'bg-purple-500',
      change: '+15% this month'
    },
    {
      label: 'Health Score',
      value: '87%',
      icon: Activity,
      color: 'bg-orange-500',
      change: 'Good overall'
    }
  ];

  const recentActivity = [
    { id: 1, action: 'Wheat harvest completed', time: '2 hours ago', type: 'harvest' },
    { id: 2, action: 'New market offer posted', time: '5 hours ago', type: 'market' },
    { id: 3, action: 'Tomatoes watered', time: '1 day ago', type: 'monitoring' },
    { id: 4, action: 'Payment received from buyer', time: '2 days ago', type: 'payment' }
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          {t('dashboard.welcome')}, {user?.name}!
        </h1>
        <p className="text-gray-600 mt-2">
          Here's what's happening with your farm today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {t('dashboard.recentActivity')}
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'harvest' ? 'bg-green-400' :
                  activity.type === 'market' ? 'bg-blue-400' :
                  activity.type === 'monitoring' ? 'bg-yellow-400' :
                  'bg-purple-400'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weather Widget */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Weather</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-900">24°C</p>
              <p className="text-sm text-gray-600">Partly Cloudy</p>
              <p className="text-xs text-gray-500 mt-1">Humidity: 65%</p>
            </div>
            <div className="text-6xl">🌤️</div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="text-xs">
              <p className="text-gray-500">Tomorrow</p>
              <p className="font-medium">26°C</p>
            </div>
            <div className="text-xs">
              <p className="text-gray-500">Thu</p>
              <p className="font-medium">23°C</p>
            </div>
            <div className="text-xs">
              <p className="text-gray-500">Fri</p>
              <p className="font-medium">28°C</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}