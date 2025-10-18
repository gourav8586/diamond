import React from 'react';
import { Users, Target, Gem, TrendingUp } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-amber-50 to-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">About Signature Diamonds</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              For over five decades, we've been crafting dreams with the world's most exquisite diamonds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <img
                src="https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg"
                alt="Diamond craftsmanship"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded in 1970, Signature Diamonds began as a family-owned business with a simple mission: to bring the world's finest diamonds to those who appreciate true luxury and craftsmanship.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Through generations of expertise and an unwavering commitment to quality, we've established ourselves as trusted partners in celebrating life's most precious moments.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we continue to uphold the same values that guided our founders: integrity, excellence, and a passion for creating timeless beauty.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
            {[
              { icon: Users, title: '50+ Years', desc: 'Of Excellence' },
              { icon: Gem, title: '10,000+', desc: 'Happy Customers' },
              { icon: Target, title: '100%', desc: 'Certified Diamonds' },
              { icon: TrendingUp, title: 'Global', desc: 'Trusted Brand' },
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg">
                <div className="inline-block p-4 bg-amber-50 rounded-full mb-4">
                  <stat.icon className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.title}</h3>
                <p className="text-gray-600">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-gradient-to-br from-amber-50 to-white rounded-xl border border-amber-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Quality First</h3>
              <p className="text-gray-600 leading-relaxed">
                Every diamond in our collection meets the highest standards of cut, clarity, color, and carat weight. We never compromise on quality.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-amber-50 to-white rounded-xl border border-amber-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Ethical Sourcing</h3>
              <p className="text-gray-600 leading-relaxed">
                We are committed to conflict-free diamonds and ethical mining practices. Your purchase supports responsible sourcing.
              </p>
            </div>
            <div className="p-8 bg-gradient-to-br from-amber-50 to-white rounded-xl border border-amber-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Customer Trust</h3>
              <p className="text-gray-600 leading-relaxed">
                Building lasting relationships through transparency, expertise, and exceptional service is at the heart of everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-br from-amber-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Commitment</h2>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            At Signature Diamonds, we don't just sell diamonds—we help create memories that last a lifetime. Each piece is selected with care, certified for authenticity, and backed by our lifetime guarantee.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Whether you're celebrating an engagement, anniversary, or simply treating yourself to something special, we're honored to be part of your journey.
          </p>
        </div>
      </section>
    </div>
  );
};
