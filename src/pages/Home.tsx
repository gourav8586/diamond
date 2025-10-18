import React from 'react';
import { Sparkles, Shield, Award, Heart } from 'lucide-react';
import { mockProducts } from '../data/mockData';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const featuredProducts = mockProducts.filter(p => p.is_featured).slice(0, 3);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-amber-50 via-white to-amber-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Where Brilliance Meets
              <span className="text-amber-600"> Elegance</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Discover the world's finest diamonds, handpicked for their exceptional quality and timeless beauty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('products')}
                className="bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-amber-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Explore Collection
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="bg-white text-amber-600 px-8 py-4 rounded-lg font-semibold border-2 border-amber-600 hover:bg-amber-50 transition-all"
              >
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Sparkles, title: 'Premium Quality', desc: 'Certified excellence in every diamond' },
              { icon: Shield, title: 'Lifetime Guarantee', desc: 'Protected investment forever' },
              { icon: Award, title: 'Expert Craftsmanship', desc: '50+ years of experience' },
              { icon: Heart, title: 'Ethical Sourcing', desc: 'Conflict-free diamonds only' },
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="inline-block p-4 bg-amber-50 rounded-full mb-4 group-hover:bg-amber-100 transition-colors">
                  <feature.icon className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-br from-amber-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Collection</h2>
            <p className="text-gray-600">Handpicked diamonds that define luxury</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-gray-500">{product.carat} ct</span>
                    <span className="text-sm text-gray-500">{product.cut} Cut</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-amber-600">
                      ${product.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => onNavigate('products')}
                      className="text-amber-600 font-semibold hover:text-amber-700 transition-colors"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('products')}
              className="bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-all shadow-md"
            >
              View All Products
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-2xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-4xl font-bold mb-4">Begin Your Diamond Journey</h2>
            <p className="text-xl mb-8 text-amber-50">
              Let our experts guide you to the perfect diamond
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-white text-amber-600 px-8 py-4 rounded-lg font-semibold hover:bg-amber-50 transition-all shadow-lg"
            >
              Contact Us Today
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
