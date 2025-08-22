import React from 'react';
import { ShoppingCart, Fish } from 'lucide-react';
import { SeafoodItem } from './CatalogPage';

interface ItemCardProps {
  item: SeafoodItem;
  onPlaceOrder: (item: SeafoodItem) => void;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onPlaceOrder }) => {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
      {/* Image or Icon */}
      {item.image ? (
        <div className="relative h-48 mb-4 rounded-xl overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      ) : (
        <div className="h-48 mb-4 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
          <Fish className="h-16 w-16 text-white" />
        </div>
      )}

      {/* Item Details */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
        
        <div className="flex justify-between items-center">
          <span className="text-lg text-gray-600">{item.quantity}</span>
          <span className="text-2xl font-bold text-cyan-600">KSh {item.price.toLocaleString()}</span>
        </div>

        <button
          onClick={() => onPlaceOrder(item)}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105"
        >
          <ShoppingCart className="h-5 w-5" />
          <span>Place Order</span>
        </button>
      </div>
    </div>
  );
};

export default ItemCard;