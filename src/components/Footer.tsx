import React from 'react';
import { Diamond, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-amber-50 to-white border-t border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Diamond className="h-8 w-8 text-amber-600" />
              <div>
                <h3 className="text-xl font-bold text-amber-700">SIGNATURE</h3>
                <p className="text-xs text-amber-600 tracking-widest">DIAMONDS</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Crafting timeless elegance with the finest diamonds. Your trusted partner in luxury and brilliance.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-600 mt-0.5" />
                <p className="text-sm text-gray-600">123 Diamond Street, New York, NY 10001</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-600" />
                <p className="text-sm text-gray-600">+1 (555) 123-4567</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-600" />
                <p className="text-sm text-gray-600">info@signaturediamonds.com</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Business Hours</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p>Saturday: 10:00 AM - 4:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-amber-200 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Signature Diamonds. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
