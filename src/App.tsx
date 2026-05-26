// src/App.tsx
import { useState } from 'react';
import { CartProvider } from './store/CartContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CatalogPage from './pages/CatalogPage';
import AdminPage from './pages/AdminPage';

export type AppPage = 'catalog' | 'admin';

function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('catalog');

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col font-body text-dark bg-surface font-normal">
        <Header currentPage={currentPage} onNavigate={setCurrentPage} />
        <main className="flex-grow">
          {currentPage === 'catalog' && <CatalogPage />}
          {currentPage === 'admin' && <AdminPage />}
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;