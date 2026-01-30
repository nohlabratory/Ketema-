
export type Currency = 'USD' | 'ETB';

export interface TransactionData {
  id: string;
  name: string;
  amount: string;
  currency: Currency;
  timestamp: string;
  status: 'Success' | 'Pending' | 'Failed';
}
