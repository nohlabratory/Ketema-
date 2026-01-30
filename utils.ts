
import { Currency } from './types';

export const generateTransactionId = (): string => {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = 'T';
  for (let i = 0; i < 11; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const formatCurrency = (amount: string, currency: Currency): string => {
  const numericValue = parseFloat(amount.replace(/[^0-9.]/g, '')) || 0;
  
  const options: Intl.NumberFormatOptions = {
    style: 'currency',
    currency: currency === 'ETB' ? 'ETB' : 'USD',
    minimumFractionDigits: 2,
  };

  const formatter = new Intl.NumberFormat(currency === 'ETB' ? 'en-ET' : 'en-US', options);
  return formatter.format(numericValue);
};

export const getCurrencySymbol = (currency: Currency): string => {
  return currency === 'ETB' ? 'Br' : '$';
};

export const getCurrentDateTime = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  
  return `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`;
};
