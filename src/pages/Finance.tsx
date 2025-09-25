import React from 'react';
import { PiggyBank, Shield, TrendingUp, FileText, ExternalLink } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Finance() {
  const { t } = useLanguage();

  const services = [
    {
      id: '1',
      title: 'Microcredit for Farmers',
      description: 'Get quick access to small loans for seeds, fertilizers, and equipment.',
      icon: PiggyBank,
      features: [
        'Low interest rates starting from 12% annually',
        'Flexible repayment terms up to 24 months',
        'Quick approval within 48 hours',
        'Minimal documentation required'
      ],
      status: 'Coming Soon'
    },
    {
      id: '2',
      title: 'Crop Insurance',
      description: 'Protect your crops against weather risks, pests, and diseases.',
      icon: Shield,
      features: [
        'Coverage up to 80% of crop value',
        'Protection against natural disasters',
        'Pest and disease coverage',
        'Satellite-based damage assessment'
      ],
      status: 'Coming Soon'
    },
    {
      id: '3',
      title: 'Investment Planning',
      description: 'Professional financial advice for agricultural investments.',
      icon: TrendingUp,
      features: [
        'Farm expansion planning',
        'Equipment financing options',
        'ROI calculations and projections',
        'Risk assessment and mitigation'
      ],
      status: 'Coming Soon'
    },
    {
      id: '4',
      title: 'Financial Documentation',
      description: 'Digital record keeping and financial reporting services.',
      icon: FileText,
      features: [
        'Automated expense tracking',
        'Revenue and profit reports',
        'Tax preparation assistance',
        'Financial health monitoring'
      ],
      status: 'Coming Soon'
    }
  ];

  const partners = [
    {
      name: 'Uzbekistan Development Bank',
      logo: '🏦',
      description: 'Agricultural development financing'
    },
    {
      name: 'National Insurance Company',
      logo: '🛡️',
      description: 'Comprehensive crop insurance'
    },
    {
      name: 'AgroFinance Solutions',
      logo: '💳',
      description: 'Specialized agricultural lending'
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('nav.finance')}</h1>
        <p className="text-gray-600 mt-2">
          Access financial services designed specifically for agricultural businesses.
        </p>
      </div>

      {/* Status Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-blue-900">Financial Services Coming Soon</h2>
            <p className="text-blue-700 mt-1">
              We're partnering with leading financial institutions to bring you comprehensive agricultural finance solutions. 
              Sign up to be notified when services become available.
            </p>
          </div>
        </div>
        <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          Get Notified
        </button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div key={service.id} className="bg-white rounded-xl shadow-sm border overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                      <span className="inline-block px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                        {service.status}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{service.description}</p>

                <div className="space-y-2">
                  <h4 className="font-medium text-gray-900">Key Features:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start space-x-2">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-2 flex-shrink-0"></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full mt-4 bg-gray-100 text-gray-500 py-2 px-4 rounded-lg cursor-not-allowed">
                  Available Soon
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Partners Section */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Our Financial Partners</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {partners.map((partner, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{partner.logo}</div>
                <div>
                  <h3 className="font-medium text-gray-900">{partner.name}</h3>
                  <p className="text-sm text-gray-600">{partner.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-8 bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Ready to Grow Your Agricultural Business?</h2>
            <p className="opacity-90">
              Join thousands of farmers who trust AgroSmart for their financial needs.
            </p>
          </div>
          <div className="flex space-x-4">
            <button className="bg-white text-green-600 px-6 py-3 rounded-lg hover:bg-gray-100 font-medium">
              Learn More
            </button>
            <button className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-green-600 font-medium flex items-center space-x-2">
              <span>Contact Us</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}