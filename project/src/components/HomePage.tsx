import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Star, MessageCircle } from 'lucide-react';

const HomePage: React.FC = () => {
  const [showContactOptions, setShowContactOptions] = useState(false);

  const handlePhoneClick = () => {
    setShowContactOptions(true);
  };

  const handleCallOption = () => {
    window.open('tel:+254790049533', '_self');
    setShowContactOptions(false);
  };

  const handleWhatsAppOption = () => {
    window.open('https://wa.me/+254790049533', '_blank');
    setShowContactOptions(false);
  };

  const handleEmailClick = () => {
    window.open('https://mail.google.com/mail/?view=cm&fs=1&to=seafoodseaside7@gmail.com&su=Seafood%20Inquiry&body=Hello%20SeasideSeafood,%0A%0AI%20would%20like%20to%20inquire%20about%20your%20seafood%20products.%0A%0AThank%20you!', '_blank');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          Fresh Seafood from the
          <span className="block bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
            Coastal Heart of Kenya
          </span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Experience the finest selection of <span className="font-semibold text-cyan-600">fresh</span>, 
          <span className="font-semibold text-cyan-600"> affordable</span>, and 
          <span className="font-semibold text-cyan-600"> authentic seafood</span> sourced directly from 
          <span className="font-semibold text-cyan-600"> Diani</span>. 
          We bring the ocean's bounty straight to your table.
        </p>
      </div>

      {/* Hero Image */}
      <div className="mb-16">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Fresh seafood display"
            className="w-full h-96 md:h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8">
            <div className="flex items-center space-x-4 text-white">
              <div className="flex items-center space-x-1">
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
                <Star className="h-5 w-5 text-yellow-400 fill-current" />
              </div>
              <span className="text-lg font-semibold">Premium Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center mb-4">
            <Clock className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Daily Fresh Catch</h3>
          <p className="text-gray-600">Our seafood is sourced daily from local fishermen in Diani, ensuring maximum freshness and quality.</p>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
          <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center mb-4">
            <MapPin className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Local Sourcing</h3>
          <p className="text-gray-600">We work directly with coastal communities in Diani to bring you authentic Kenyan seafood.</p>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center mb-4">
            <Star className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Premium Quality</h3>
          <p className="text-gray-600">Every piece of seafood is carefully selected and handled to maintain the highest standards of quality.</p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">Get in Touch</h3>
          <p className="text-xl text-gray-600">Ready to order or have questions? Contact us today!</p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          {/* Phone Button */}
          <button
            onClick={handlePhoneClick}
            className="group bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center space-x-3"
          >
            <Phone className="h-6 w-6" />
            <span className="text-lg font-semibold">0790049533</span>
          </button>

          {/* Email Button */}
          <button
            onClick={handleEmailClick}
            className="group bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center space-x-3"
          >
            <Mail className="h-6 w-6" />
            <span className="text-lg font-semibold">Email Us</span>
          </button>
        </div>
      </div>

      {/* Contact Options Modal */}
      {showContactOptions && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl transform animate-in fade-in zoom-in">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Choose Contact Method</h3>
            <div className="space-y-4">
              <button
                onClick={handleCallOption}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-6 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3"
              >
                <Phone className="h-6 w-6" />
                <span className="text-lg font-semibold">Call Directly</span>
              </button>
              
              <button
                onClick={handleWhatsAppOption}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-3"
              >
                <MessageCircle className="h-6 w-6" />
                <span className="text-lg font-semibold">WhatsApp</span>
              </button>
            </div>
            
            <button
              onClick={() => setShowContactOptions(false)}
              className="w-full mt-4 text-gray-500 hover:text-gray-700 py-2 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;