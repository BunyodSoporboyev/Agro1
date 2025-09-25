import React, { useState } from 'react';
import { Plus, Phone, MapPin, Calendar, Package } from 'lucide-react';
import { MarketOffer } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

export default function Market() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [offers, setOffers] = useState<MarketOffer[]>([
    {
      id: '1',
      farmerId: '1',
      farmerName: 'Ahmad Karimov',
      farmerPhone: '+998901234567',
      cropType: 'Wheat',
      quantity: 500,
      unit: 'tons',
      pricePerUnit: 2500,
      currency: 'UZS',
      quality: 'Grade A',
      harvestDate: '2024-07-15',
      location: 'Tashkent Region',
      description: 'High-quality winter wheat, properly stored and ready for immediate delivery.',
      status: 'active',
      createdAt: '2024-01-10'
    },
    {
      id: '2',
      farmerId: '2',
      farmerName: 'Olim Salimov',
      farmerPhone: '+998909876543',
      cropType: 'Tomatoes',
      quantity: 50,
      unit: 'tons',
      pricePerUnit: 8000,
      currency: 'UZS',
      quality: 'Premium',
      harvestDate: '2024-08-20',
      location: 'Samarkand Region',
      description: 'Fresh greenhouse tomatoes, perfect for markets and restaurants.',
      status: 'active',
      createdAt: '2024-01-12'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [viewMode, setViewMode] = useState<'browse' | 'manage'>('browse');

  const userOffers = offers.filter(offer => offer.farmerId === user?.id);

  const handleSubmit = (formData: Omit<MarketOffer, 'id' | 'createdAt'>) => {
    const newOffer: MarketOffer = {
      ...formData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setOffers(prev => [...prev, newOffer]);
    setShowForm(false);
  };

  const formatPrice = (price: number, currency: string) => {
    return `${price.toLocaleString()} ${currency}`;
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{t('market.title')}</h1>
        <div className="flex space-x-4">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('browse')}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                viewMode === 'browse' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600'
              }`}
            >
              Browse Offers
            </button>
            {user?.role === 'farmer' && (
              <button
                onClick={() => setViewMode('manage')}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  viewMode === 'manage' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600'
                }`}
              >
                My Offers
              </button>
            )}
          </div>
          {user?.role === 'farmer' && (
            <button
              onClick={() => setShowForm(true)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>{t('market.addOffer')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Market Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(viewMode === 'browse' ? offers : userOffers).map((offer) => (
          <div key={offer.id} className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{offer.cropType}</h3>
                  <p className="text-gray-600">{offer.quality}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">
                    {formatPrice(offer.pricePerUnit, offer.currency)}
                  </p>
                  <p className="text-sm text-gray-500">per {offer.unit}</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Package className="w-4 h-4" />
                  <span className="text-sm">{offer.quantity} {offer.unit} available</span>
                </div>
                
                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Harvested: {offer.harvestDate}</span>
                </div>

                <div className="flex items-center space-x-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{offer.location}</span>
                </div>
              </div>

              {offer.description && (
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {offer.description}
                </p>
              )}

              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{offer.farmerName}</p>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Phone className="w-3 h-3" />
                      <span className="text-xs">{offer.farmerPhone}</span>
                    </div>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm">
                    Contact
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {(viewMode === 'manage' && userOffers.length === 0) && (
        <div className="text-center py-12">
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No offers yet</h3>
          <p className="text-gray-600 mb-4">Start by creating your first market offer.</p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            {t('market.addOffer')}
          </button>
        </div>
      )}

      {/* Add Offer Form Modal */}
      {showForm && (
        <OfferForm
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

interface OfferFormProps {
  onSubmit: (data: Omit<MarketOffer, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
}

function OfferForm({ onSubmit, onCancel }: OfferFormProps) {
  const { t } = useLanguage();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    farmerId: user?.id || '',
    farmerName: user?.name || '',
    farmerPhone: user?.phone || '',
    cropType: '',
    quantity: 0,
    unit: 'tons',
    pricePerUnit: 0,
    currency: 'UZS',
    quality: '',
    harvestDate: '',
    location: user?.location || '',
    description: '',
    status: 'active' as const
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-semibold mb-4">{t('market.addOffer')}</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('market.cropType')}
            </label>
            <input
              type="text"
              value={formData.cropType}
              onChange={(e) => setFormData(prev => ({ ...prev, cropType: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('market.quantity')}
              </label>
              <input
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseFloat(e.target.value) || 0 }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Unit
              </label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData(prev => ({ ...prev, unit: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="tons">Tons</option>
                <option value="kg">Kilograms</option>
                <option value="bags">Bags</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('market.price')} per unit
              </label>
              <input
                type="number"
                value={formData.pricePerUnit}
                onChange={(e) => setFormData(prev => ({ ...prev, pricePerUnit: parseFloat(e.target.value) || 0 }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Currency
              </label>
              <select
                value={formData.currency}
                onChange={(e) => setFormData(prev => ({ ...prev, currency: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="UZS">UZS</option>
                <option value="USD">USD</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quality Grade
            </label>
            <input
              type="text"
              value={formData.quality}
              onChange={(e) => setFormData(prev => ({ ...prev, quality: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="e.g., Grade A, Premium, Standard"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Harvest Date
            </label>
            <input
              type="date"
              value={formData.harvestDate}
              onChange={(e) => setFormData(prev => ({ ...prev, harvestDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description (Optional)
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Additional details about your crop..."
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
            >
              {t('common.submit')}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400"
            >
              {t('common.cancel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}