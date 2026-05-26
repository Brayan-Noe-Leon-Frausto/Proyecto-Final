// src/components/admin/DeleteConfirm.tsx
import React from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  productName: string;
  isLoading: boolean;
}

export const DeleteConfirm: React.FC<DeleteConfirmProps> = ({
  isOpen,
  onClose,
  onConfirm,
  productName,
  isLoading,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirmar Eliminación">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center text-error mb-2">
          <AlertTriangle size={24} />
        </div>
        
        <div>
          <h3 className="text-lg font-medium text-dark mb-2">
            ¿Estás seguro de eliminar este producto?
          </h3>
          <p className="text-gray-500 text-sm">
            Estás a punto de eliminar <span className="font-bold text-dark">"{productName}"</span>. 
            Esta acción no se puede deshacer.
          </p>
        </div>

        <div className="flex space-x-3 w-full pt-4 mt-2 border-t border-gray-100">
          <Button 
            variant="outline" 
            fullWidth 
            onClick={onClose} 
            disabled={isLoading}
          >
            Cancelar
          </Button>
          <Button 
            variant="danger" 
            fullWidth 
            onClick={onConfirm} 
            isLoading={isLoading}
          >
            Sí, eliminar
          </Button>
        </div>
      </div>
    </Modal>
  );
};