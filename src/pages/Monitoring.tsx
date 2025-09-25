import React, { useState } from 'react';
import { Plus, Edit, Trash2, BarChart3 } from 'lucide-react';
import { CropData } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Monitoring() {
  const { t } = useLanguage();
  const [crops, setCrops] = useState<CropData[]>([
    {
      id: '1',
      cropName: 'Wheat',
      variety: 'Winter Wheat',
      plantingDate: '2024-10-15',
      expectedHarvest: '2024-07-20',
      area: 50,
      soilType: 'Clay Loam',
      growthStage: 'Vegetative',
      healthStatus: 'good',
      notes: 'Regular irrigation schedule',
      farmerId: '1'
    },
    {
      id: '2',
      cropName: 'Tomatoes',
      variety: 'Roma',
      plantingDate: '2024-03-10',
      expectedHarvest: '2024-08-15',
      area: 15,
      soilType: 'Sandy Loam',
      growthStage: 'Flowering',
      healthStatus: 'excellent',
      notes: 'Greenhouse cultivation',
      farmerId: '1'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingCrop, setEditingCrop] = useState<CropData | null>(null);

  const chartData = {
    labels: crops.map(crop => crop.cropName),
    datasets: [
      {
        label: 'Area (hectares)',
        data: crops.map(crop => crop.area),
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Crop Area Distribution',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const getHealthStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'average': return 'bg-yellow-100 text-yellow-800';
      case 'poor': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleSubmit = (formData: Omit<CropData, 'id' | 'farmerId'>) => {
    if (editingCrop) {
      setCrops(prev => prev.map(crop => 
        crop.id === editingCrop.id 
          ? { ...formData, id: editingCrop.id, farmerId: editingCrop.farmerId }
          : crop
      ));
      setEditingCrop(null);
    } else {
      const newCrop: CropData = {
        ...formData,
        id: Date.now().toString(),
        farmerId: '1'
      };
      setCrops(prev => [...prev, newCrop]);
    }
    setShowForm(false);
  };

  const handleEdit = (crop: CropData) => {
    setEditingCrop(crop);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setCrops(prev => prev.filter(crop => crop.id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{t('monitoring.title')}</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>{t('monitoring.addCrop')}</span>
        </button>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <BarChart3 className="w-5 h-5 text-green-600" />
          <h2 className="text-xl font-semibold text-gray-900">Crop Overview</h2>
        </div>
        <div className="h-64">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Crops Table */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('monitoring.cropName')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('monitoring.variety')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('monitoring.area')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Growth Stage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('monitoring.healthStatus')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {crops.map((crop) => (
                <tr key={crop.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{crop.cropName}</div>
                    <div className="text-sm text-gray-500">Planted: {crop.plantingDate}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {crop.variety}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {crop.area} ha
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {crop.growthStage}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getHealthStatusColor(crop.healthStatus)}`}>
                      {crop.healthStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(crop)}
                        className="text-indigo-600 hover:text-indigo-900"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(crop.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <CropForm
          crop={editingCrop}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingCrop(null);
          }}
        />
      )}
    </div>
  );
}

interface CropFormProps {
  crop: CropData | null;
  onSubmit: (data: Omit<CropData, 'id' | 'farmerId'>) => void;
  onCancel: () => void;
}

function CropForm({ crop, onSubmit, onCancel }: CropFormProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    cropName: crop?.cropName || '',
    variety: crop?.variety || '',
    plantingDate: crop?.plantingDate || '',
    expectedHarvest: crop?.expectedHarvest || '',
    area: crop?.area || 0,
    soilType: crop?.soilType || '',
    growthStage: crop?.growthStage || '',
    healthStatus: crop?.healthStatus || 'good' as const,
    notes: crop?.notes || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-semibold mb-4">
          {crop ? 'Edit Crop' : t('monitoring.addCrop')}
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('monitoring.cropName')}
            </label>
            <input
              type="text"
              value={formData.cropName}
              onChange={(e) => setFormData(prev => ({ ...prev, cropName: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('monitoring.variety')}
            </label>
            <input
              type="text"
              value={formData.variety}
              onChange={(e) => setFormData(prev => ({ ...prev, variety: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('monitoring.plantingDate')}
            </label>
            <input
              type="date"
              value={formData.plantingDate}
              onChange={(e) => setFormData(prev => ({ ...prev, plantingDate: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expected Harvest
            </label>
            <input
              type="date"
              value={formData.expectedHarvest}
              onChange={(e) => setFormData(prev => ({ ...prev, expectedHarvest: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('monitoring.area')}
            </label>
            <input
              type="number"
              step="0.1"
              value={formData.area}
              onChange={(e) => setFormData(prev => ({ ...prev, area: parseFloat(e.target.value) || 0 }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Soil Type
            </label>
            <input
              type="text"
              value={formData.soilType}
              onChange={(e) => setFormData(prev => ({ ...prev, soilType: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Growth Stage
            </label>
            <select
              value={formData.growthStage}
              onChange={(e) => setFormData(prev => ({ ...prev, growthStage: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >
              <option value="">Select stage</option>
              <option value="Seeding">Seeding</option>
              <option value="Germination">Germination</option>
              <option value="Vegetative">Vegetative</option>
              <option value="Flowering">Flowering</option>
              <option value="Fruiting">Fruiting</option>
              <option value="Maturation">Maturation</option>
              <option value="Harvest">Harvest</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('monitoring.healthStatus')}
            </label>
            <select
              value={formData.healthStatus}
              onChange={(e) => setFormData(prev => ({ ...prev, healthStatus: e.target.value as any }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
              required
            >
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="average">Average</option>
              <option value="poor">Poor</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
            >
              {t('common.save')}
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