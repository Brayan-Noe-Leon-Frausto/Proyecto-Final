// src/constants/index.ts
import { ClinicInfo } from '../types';

export const CLINIC_INFO: ClinicInfo = {
  name: "Clínica Veterinaria PetCare",
  address: "Av. Reforma 1234, Col. Centro, Mexicali, B.C., México",
  phones: ["+52 686 123 4567", "+52 686 765 4321"],
  schedule: "Lunes a Viernes: 9:00 - 19:00 | Sábado: 9:00 - 14:00",
  email: "contacto@vetpetcare.mx",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3359.5!2d-115.4!3d32.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDM2JzAwLjAiTiAxMTXCsDI0JzAwLjAiVw!5e0!3m2!1ses!2smx!4v1234567890"
};

export const CART_STORAGE_KEY = 'vetshop_cart';
export const CLIENT_STORAGE_KEY = 'vetshop_client';