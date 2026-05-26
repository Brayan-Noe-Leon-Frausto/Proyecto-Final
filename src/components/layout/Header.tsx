// src/components/layout/Header.tsx
import React, { useState } from 'react';
import { PawPrint, ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { Badge } from '@/components/ui/Badge';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { AppPage } from '@/App';

interface HeaderProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const { totalItems } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (page: AppPage) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className="bg-surface shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-primary">
            <PawPrint size={32} />
            <h1 className="text-2xl font-display font-bold text-dark">VetShop</h1>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => handleNavClick('catalog')}
              className={`font-medium transition-colors ${
                currentPage === 'catalog' ? 'text-primary' : 'text-gray-600 hover:text-primary'
              }`}
            >
              Catálogo
            </button>
            <button
              onClick={() => handleNavClick('admin')}
              className={`font-medium transition-colors ${
                currentPage === 'admin' ? 'text-primary' : 'text-gray-600 hover:text-primary'
              }`}
            >
              Administrar productos
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <button 
              className="relative p-2 text-dark hover:text-primary transition-colors"
              onClick={() => setIsCartOpen(true)}
              aria-label="Abrir carrito"
            >
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/4">
                  <Badge variant="accent">{totalItems}</Badge>
                </span>
              )}
            </button>
            
            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-dark"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-2 space-y-2 pb-4 shadow-lg absolute w-full left-0">
            <button
              onClick={() => handleNavClick('catalog')}
              className={`block w-full text-left py-2 font-medium ${
                currentPage === 'catalog' ? 'text-primary' : 'text-gray-600'
              }`}
            >
              Catálogo
            </button>
            <button
              onClick={() => handleNavClick('admin')}
              className={`block w-full text-left py-2 font-medium ${
                currentPage === 'admin' ? 'text-primary' : 'text-gray-600'
              }`}
            >
              Administrar productos
            </button>
          </div>
        )}
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;