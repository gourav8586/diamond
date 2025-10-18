import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Products } from './pages/Products';
import { Contact } from './pages/Contact';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';

type Page = 'home' | 'about' | 'products' | 'contact' | 'admin' | 'admin-dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    const adminAuth = localStorage.getItem('adminAuth');
    if (adminAuth === 'true') {
      setIsAdminAuthenticated(true);
    }
  }, []);

  const handleNavigation = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo(0, 0);
  };

  const handleAdminLogin = () => {
    setIsAdminAuthenticated(true);
    setCurrentPage('admin-dashboard');
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setCurrentPage('home');
  };

  if (currentPage === 'admin' || (currentPage === 'admin-dashboard' && !isAdminAuthenticated)) {
    return <AdminLogin onLogin={handleAdminLogin} />;
  }

  if (currentPage === 'admin-dashboard' && isAdminAuthenticated) {
    return <AdminDashboard onLogout={handleAdminLogout} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage={currentPage} onNavigate={handleNavigation} />

      <main className="flex-grow">
        {currentPage === 'home' && <Home onNavigate={handleNavigation} />}
        {currentPage === 'about' && <About />}
        {currentPage === 'products' && <Products />}
        {currentPage === 'contact' && <Contact />}
      </main>

      <Footer />

      <button
        onClick={() => handleNavigation('admin')}
        className="fixed bottom-4 right-4 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-900 transition-colors text-xs"
        title="Admin Access"
      >
        Admin
      </button>
    </div>
  );
}

export default App;
