import React, { useState, useEffect } from 'react';
import { LogOut, Plus, Edit, Trash2, Mail, Package, BarChart } from 'lucide-react';
import { Product, ContactSubmission } from '../types';
import { mockProducts } from '../data/mockData';

interface AdminDashboardProps {
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'contacts'>('overview');
  const [products, setProducts] = useState<Product[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);

  useEffect(() => {
    const storedProducts = localStorage.getItem('products');
    setProducts(storedProducts ? JSON.parse(storedProducts) : mockProducts);

    const storedContacts = localStorage.getItem('contactSubmissions');
    setContacts(storedContacts ? JSON.parse(storedContacts) : []);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    onLogout();
  };

  const saveProducts = (updatedProducts: Product[]) => {
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    setProducts(updatedProducts);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const updated = products.filter(p => p.id !== id);
      saveProducts(updated);
    }
  };

  const handleMarkAsRead = (id: string) => {
    const updated = contacts.map(c =>
      c.id === id ? { ...c, is_read: true } : c
    );
    localStorage.setItem('contactSubmissions', JSON.stringify(updated));
    setContacts(updated);
  };

  const unreadCount = contacts.filter(c => !c.is_read).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-4 px-4 font-semibold transition-colors ${
              activeTab === 'overview'
                ? 'text-amber-600 border-b-2 border-amber-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`pb-4 px-4 font-semibold transition-colors ${
              activeTab === 'products'
                ? 'text-amber-600 border-b-2 border-amber-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`pb-4 px-4 font-semibold transition-colors relative ${
              activeTab === 'contacts'
                ? 'text-amber-600 border-b-2 border-amber-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Contact Submissions ({contacts.length})
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {activeTab === 'overview' && (
          <OverviewTab products={products} contacts={contacts} unreadCount={unreadCount} />
        )}

        {activeTab === 'products' && (
          <ProductsTab
            products={products}
            onDelete={handleDeleteProduct}
            onEdit={setEditingProduct}
            onAdd={() => setShowProductForm(true)}
          />
        )}

        {activeTab === 'contacts' && (
          <ContactsTab contacts={contacts} onMarkAsRead={handleMarkAsRead} />
        )}
      </div>

      {(showProductForm || editingProduct) && (
        <ProductFormModal
          product={editingProduct}
          products={products}
          onSave={saveProducts}
          onClose={() => {
            setShowProductForm(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
};

const OverviewTab: React.FC<{
  products: Product[];
  contacts: ContactSubmission[];
  unreadCount: number;
}> = ({ products, contacts, unreadCount }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-amber-50 rounded-lg">
            <Package className="h-8 w-8 text-amber-600" />
          </div>
        </div>
        <h3 className="text-3xl font-bold text-gray-900 mb-1">{products.length}</h3>
        <p className="text-gray-600">Total Products</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-blue-50 rounded-lg">
            <Mail className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <h3 className="text-3xl font-bold text-gray-900 mb-1">{contacts.length}</h3>
        <p className="text-gray-600">Contact Submissions</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-red-50 rounded-lg">
            <BarChart className="h-8 w-8 text-red-600" />
          </div>
        </div>
        <h3 className="text-3xl font-bold text-gray-900 mb-1">{unreadCount}</h3>
        <p className="text-gray-600">Unread Messages</p>
      </div>
    </div>
  );
};

const ProductsTab: React.FC<{
  products: Product[];
  onDelete: (id: string) => void;
  onEdit: (product: Product) => void;
  onAdd: () => void;
}> = ({ products, onDelete, onEdit, onAdd }) => {
  return (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-900">Manage Products</h2>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Specs</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Price</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Featured</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">{product.name}</p>
                        <p className="text-sm text-gray-500 line-clamp-1">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-600">
                      <p>{product.carat} ct | {product.cut}</p>
                      <p>{product.color} | {product.clarity}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-amber-600">
                      ${product.price.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        product.is_featured
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {product.is_featured ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onEdit(product)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(product.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ContactsTab: React.FC<{
  contacts: ContactSubmission[];
  onMarkAsRead: (id: string) => void;
}> = ({ contacts, onMarkAsRead }) => {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Submissions</h2>

      <div className="space-y-4">
        {contacts.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <p className="text-gray-500">No contact submissions yet</p>
          </div>
        ) : (
          contacts
            .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
            .map((contact) => (
              <div
                key={contact.id}
                className={`bg-white rounded-xl shadow-lg p-6 ${
                  !contact.is_read ? 'border-2 border-amber-200' : ''
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{contact.name}</h3>
                    <p className="text-gray-600">{contact.email}</p>
                    {contact.phone && <p className="text-gray-600">{contact.phone}</p>}
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">
                      {new Date(contact.created_at).toLocaleDateString()}
                    </p>
                    {!contact.is_read && (
                      <button
                        onClick={() => onMarkAsRead(contact.id)}
                        className="mt-2 text-sm text-amber-600 hover:text-amber-700 font-semibold"
                      >
                        Mark as Read
                      </button>
                    )}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">{contact.message}</p>
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
};

const ProductFormModal: React.FC<{
  product: Product | null;
  products: Product[];
  onSave: (products: Product[]) => void;
  onClose: () => void;
}> = ({ product, products, onSave, onClose }) => {
  const [formData, setFormData] = useState<Partial<Product>>(
    product || {
      name: '',
      description: '',
      carat: 0,
      cut: 'Excellent',
      color: 'D',
      clarity: 'IF',
      price: 0,
      image_url: '',
      is_featured: false,
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (product) {
      const updated = products.map(p =>
        p.id === product.id ? { ...product, ...formData, updated_at: new Date().toISOString() } : p
      );
      onSave(updated);
    } else {
      const newProduct: Product = {
        id: Date.now().toString(),
        ...formData as Omit<Product, 'id' | 'created_at' | 'updated_at'>,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      onSave([...products, newProduct]);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {product ? 'Edit Product' : 'Add New Product'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Product Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Carat</label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.carat}
                onChange={(e) => setFormData({ ...formData, carat: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Cut</label>
              <select
                required
                value={formData.cut}
                onChange={(e) => setFormData({ ...formData, cut: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              >
                <option>Excellent</option>
                <option>Ideal</option>
                <option>Very Good</option>
                <option>Good</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Color</label>
              <input
                type="text"
                required
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Clarity</label>
              <input
                type="text"
                required
                value={formData.clarity}
                onChange={(e) => setFormData({ ...formData, clarity: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Price ($)</label>
            <input
              type="number"
              required
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Image URL</label>
            <input
              type="url"
              required
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.is_featured}
              onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
              className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
            />
            <label htmlFor="featured" className="text-sm font-semibold text-gray-700">
              Featured Product
            </label>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
            >
              {product ? 'Update Product' : 'Add Product'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
