// src/utils/generatePDF.ts
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CartItem, ClinicInfo } from '../types';
import { formatCurrency } from './formatCurrency';

export const generateOrderPDF = (
  items: CartItem[],
  clientName: string,
  clinicInfo: ClinicInfo,
  total: number
) => {
  const doc = new jsPDF();
  const dateStr = new Date().toLocaleDateString('es-MX');
  const fileNameDate = new Date().toISOString().split('T')[0];
  const formattedClientName = clientName.trim() || 'Cliente';

  // Title / Clinic Info
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text(clinicInfo.name, 14, 22);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Fecha: ${dateStr}`, 14, 30);
  doc.text(`Pedido de: ${formattedClientName}`, 14, 35);

  // Table Data
  const tableData = items.map((item, index) => [
    (index + 1).toString(),
    item.product.name,
    item.quantity.toString(),
    formatCurrency(item.product.price),
    formatCurrency(item.product.price * item.quantity)
  ]);

  tableData.push([
    '', '', '', 'TOTAL:', formatCurrency(total)
  ]);

  autoTable(doc, {
    startY: 45,
    head: [['#', 'Producto', 'Cant.', 'P.Unit', 'Total']],
    body: tableData,
    theme: 'striped',
    headStyles: { fillColor: [22, 163, 74] }, // Tailwind primary green
    footStyles: { fillColor: [249, 115, 22] },
    didDrawCell: (data) => {
      // Bold the total row
      if (data.row.index === tableData.length - 1) {
        doc.setFont('helvetica', 'bold');
      }
    }
  });

  const finalY = (doc as any).lastAutoTable.finalY || 45;

  // Footer / Instructions
  doc.setFontSize(10);
  doc.setFont('helvetica', 'italic');
  doc.text('Presente este documento en caja para agilizar su atención.', 14, finalY + 15);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`${clinicInfo.address} | Tel: ${clinicInfo.phones.join(' / ')}`, 14, finalY + 25);

  // Save the PDF
  const safeName = formattedClientName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  doc.save(`pedido-${safeName}-${fileNameDate}.pdf`);
};