import React, { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { mockProducts } from '../data/mockData';
import { Product } from '../types';

export const Products: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCut, setSelectedCut] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');

  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCut = selectedCut === 'all' || product.cut === selectedCut;

    let matchesPrice = true;
    if (priceRange === 'under20k') matchesPrice = product.price < 20000;
    else if (priceRange === '20k-30k') matchesPrice = product.price >= 20000 && product.price < 30000;
    else if (priceRange === 'over30k') matchesPrice = product.price >= 30000;

    return matchesSearch && matchesCut && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-white">
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Our Collection</h1>
            <p className="text-xl text-gray-600">Discover exceptional diamonds crafted for perfection</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search diamonds..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
              >
                <SlidersHorizontal className="h-5 w-5" />
                Filters
              </button>
            </div>

            {showFilters && (
              <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Cut Quality</label>
                  <select
                    value={selectedCut}
                    onChange={(e) => setSelectedCut(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="all">All Cuts</option>
                    <option value="Excellent">Excellent</option>
                    <option value="Ideal">Ideal</option>
                    <option value="Very Good">Very Good</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Price Range</label>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="all">All Prices</option>
                    <option value="under20k">Under $20,000</option>
                    <option value="20k-30k">$20,000 - $30,000</option>
                    <option value="over30k">Over $30,000</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          <div className="mb-6">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-amber-600">{filteredProducts.length}</span> products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500">No products match your filters</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCut('all');
                  setPriceRange('all');
                }}
                className="mt-4 text-amber-600 hover:text-amber-700 font-semibold"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
      <div className="h-72 overflow-hidden bg-gray-100">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>

        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="bg-amber-50 p-2 rounded">
            <p className="text-gray-500 text-xs">Carat</p>
            <p className="font-semibold text-gray-800">{product.carat} ct</p>
          </div>
          <div className="bg-amber-50 p-2 rounded">
            <p className="text-gray-500 text-xs">Cut</p>
            <p className="font-semibold text-gray-800">{product.cut}</p>
          </div>
          <div className="bg-amber-50 p-2 rounded">
            <p className="text-gray-500 text-xs">Color</p>
            <p className="font-semibold text-gray-800">{product.color}</p>
          </div>
          <div className="bg-amber-50 p-2 rounded">
            <p className="text-gray-500 text-xs">Clarity</p>
            <p className="font-semibold text-gray-800">{product.clarity}</p>
          </div>
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <span className="text-2xl font-bold text-amber-600">
            ${product.price.toLocaleString()}
          </span>
          <button className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors text-sm font-semibold">
            Inquire Now
          </button>
        </div>
      </div>
    </div>
  );
};
