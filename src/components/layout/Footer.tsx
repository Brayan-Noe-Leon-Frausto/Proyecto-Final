// src/components/layout/Footer.tsx
import React from 'react';
import { PawPrint, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { CLINIC_INFO } from '@/constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white pt-12 pb-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2 text-primary">
              <PawPrint size={32} />
              <h2 className="text-2xl font-display font-bold text-white">VetShop</h2>
            </div>
            <p className="text-gray-400 max-w-sm">
              Tu tienda de confianza para el cuidado y bienestar de tus mascotas. Calidad y servicio a tu alcance.
            </p>
          </div>

          {/* Column 2: Contact Info */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-xl font-display font-bold mb-2">Contacto</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-primary flex-shrink-0 mt-1" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-primary flex-shrink-0" />
                <span>{CLINIC_INFO.phones.join(' / ')}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-primary flex-shrink-0" />
                <span>{CLINIC_INFO.email}</span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={20} className="text-primary flex-shrink-0 mt-1" />
                <span>{CLINIC_INFO.schedule}</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Map Location */}
          <div className="flex flex-col space-y-4">
             <h3 className="text-xl font-display font-bold mb-2">Ubicación</h3>
             <div className="w-full h-48 rounded-lg overflow-hidden bg-gray-800">
                <iframe 
                  src={CLINIC_INFO.mapEmbedUrl}
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa de ubicación de la clínica"
                ></iframe>
             </div>
          </div>

        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {CLINIC_INFO.name}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;