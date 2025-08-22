import React, { useState } from 'react';
import { Phone, Mail, Fish, MapPin, Clock, Star } from 'lucide-react';
import HomePage from './components/HomePage';
import CatalogPage from './components/CatalogPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'catalog'>('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Fish className="h-8 w-8 text-cyan-600" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                SeasideSeafood
              </h1>
            </div>
            <div className="flex space-x-6">
              <button
                onClick={() => setCurrentPage('home')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  currentPage === 'home'
                    ? 'bg-cyan-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-cyan-600 hover:bg-white/50'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setCurrentPage('catalog')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  currentPage === 'catalog'
                    ? 'bg-cyan-500 text-white shadow-lg'
                    : 'text-gray-600 hover:text-cyan-600 hover:bg-white/50'
                }`}
              >
                Catalog
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      {currentPage === 'home' ? <HomePage /> : <CatalogPage />}
    </div>
  );
}

export default App;