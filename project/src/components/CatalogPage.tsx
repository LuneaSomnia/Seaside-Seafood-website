import React, { useState } from 'react';
import { Fish } from 'lucide-react';
import ItemCard from './ItemCard';
import OrderModal from './OrderModal';

export interface SeafoodItem {
  id: string;
  name: string;
  price: number;
  quantity: string;
  category: string;
  image?: string;
}

const CatalogPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'fish' | 'prawns' | 'other'>('fish');
  const [selectedItem, setSelectedItem] = useState<SeafoodItem | null>(null);
  const [showOrderModal, setShowOrderModal] = useState(false);

  const fishItems: SeafoodItem[] = [
    { id: 'tuna', name: 'Tuna', price: 600, quantity: '1 KG', category: 'fish' },
    { id: 'red-snapper', name: 'Red Snapper', price: 600, quantity: '1 KG', category: 'fish' },
    { id: 'white-snapper', name: 'White Snapper', price: 600, quantity: '1 KG', category: 'fish' },
    { id: 'parrot-fish', name: 'Parrot Fish', price: 600, quantity: '1 KG', category: 'fish' },
    { id: 'black-runner', name: 'Black Runner', price: 600, quantity: '1 KG', category: 'fish' },
    { id: 'rockod-fish', name: 'Rockod Fish (Tewa)', price: 600, quantity: '1 KG', category: 'fish' },
    { id: 'seabus', name: 'Seabus', price: 600, quantity: '1 KG', category: 'fish' },
    { id: 'kingfish', name: 'KingFish', price: 600, quantity: '1 KG', category: 'fish' },
    { id: 'kolekole', name: 'Kolekole', price: 600, quantity: '1 KG', category: 'fish' },
    { id: 'pandu', name: 'Pandu', price: 600, quantity: '1 KG', category: 'fish' },
  ];

  const prawnItems: SeafoodItem[] = [
    { id: 'king-prawns', name: 'King Prawns', price: 2500, quantity: '1 KG', category: 'prawns' },
    { id: 'queen-prawns', name: 'Queen Prawns', price: 1400, quantity: '1 KG', category: 'prawns' },
    { id: 'tiger-prawns', name: 'Tiger Prawns', price: 2000, quantity: '1 KG', category: 'prawns' },
    { id: 'jumbo-prawns', name: 'Jumbo Prawns', price: 3200, quantity: '1 KG', category: 'prawns' },
    { id: 'mixed-prawns', name: 'Mixed Prawns', price: 1600, quantity: '1 KG', category: 'prawns' },
  ];

  const otherItems: SeafoodItem[] = [
    { 
      id: 'kalamari', 
      name: 'Kalamari (Squid)', 
      price: 800, 
      quantity: '1 KG', 
      category: 'other',
      image: 'https://images.pexels.com/photos/5677743/pexels-photo-5677743.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    { 
      id: 'octopus', 
      name: 'Octopus', 
      price: 600, 
      quantity: '1 KG', 
      category: 'other',
      image: 'https://images.pexels.com/photos/3296434/pexels-photo-3296434.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    { 
      id: 'lobster', 
      name: 'Lobster', 
      price: 2400, 
      quantity: '1 KG', 
      category: 'other',
      image: 'https://images.pexels.com/photos/566344/pexels-photo-566344.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    { 
      id: 'oyster', 
      name: 'Oyster', 
      price: 550, 
      quantity: '1 KG', 
      category: 'other',
      image: 'https://images.pexels.com/photos/5717463/pexels-photo-5717463.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    { 
      id: 'crabs', 
      name: 'Crabs', 
      price: 750, 
      quantity: '1 KG', 
      category: 'other',
      image: 'https://images.pexels.com/photos/7788009/pexels-photo-7788009.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
  ];

  const handlePlaceOrder = (item: SeafoodItem) => {
    setSelectedItem(item);
    setShowOrderModal(true);
  };

  const getCurrentItems = () => {
    switch (activeTab) {
      case 'fish':
        return fishItems;
      case 'prawns':
        return prawnItems;
      case 'other':
        return otherItems;
      default:
        return fishItems;
    }
  };

  const getTabImage = (tab: string) => {
    switch (tab) {
      case 'fish':
        return 'https://images.pexels.com/photos/128408/pexels-photo-128408.jpeg?auto=compress&cs=tinysrgb&w=300';
      case 'prawns':
        return 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=300';
      default:
        return '';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Fresh Seafood Catalog</h2>
        <p className="text-xl text-gray-600">Browse our selection of premium seafood, all priced per kilogram</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        {/* Fish Tab */}
        <div 
          className={`relative flex-1 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 transform hover:scale-105 ${
            activeTab === 'fish' ? 'ring-4 ring-cyan-500 shadow-2xl' : 'shadow-lg hover:shadow-xl'
          }`}
          onClick={() => setActiveTab('fish')}
        >
          <img
            src={getTabImage('fish')}
            alt="Fresh Fish"
            className="w-full h-32 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white text-xl font-bold">Fresh Fish</h3>
            <p className="text-white/90 text-sm">Premium catch from Diani waters</p>
          </div>
        </div>

        {/* Prawns Tab */}
        <div 
          className={`relative flex-1 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 transform hover:scale-105 ${
            activeTab === 'prawns' ? 'ring-4 ring-cyan-500 shadow-2xl' : 'shadow-lg hover:shadow-xl'
          }`}
          onClick={() => setActiveTab('prawns')}
        >
          <img
            src={getTabImage('prawns')}
            alt="Fresh Prawns"
            className="w-full h-32 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white text-xl font-bold">Premium Prawns</h3>
            <p className="text-white/90 text-sm">Various sizes and types available</p>
          </div>
        </div>

        {/* Other Seafood Tab */}
        <div 
          className={`relative flex-1 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-teal-500 to-cyan-600 ${
            activeTab === 'other' ? 'ring-4 ring-cyan-500 shadow-2xl' : 'shadow-lg hover:shadow-xl'
          }`}
          onClick={() => setActiveTab('other')}
        >
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
          <div className="relative h-32 flex items-center justify-center">
            <div className="text-center">
              <Fish className="h-12 w-12 text-white mx-auto mb-2" />
              <h3 className="text-white text-xl font-bold">Other Seafood</h3>
              <p className="text-white/90 text-sm">Specialty items & delicacies</p>
            </div>
          </div>
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {getCurrentItems().map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            onPlaceOrder={handlePlaceOrder}
          />
        ))}
      </div>

      {/* Order Modal */}
      {showOrderModal && selectedItem && (
        <OrderModal
          item={selectedItem}
          onClose={() => {
            setShowOrderModal(false);
            setSelectedItem(null);
          }}
        />
      )}
    </div>
  );
};

export default CatalogPage;