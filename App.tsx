
import React, { useState } from 'react';
import { CreditCard, Wallet, ArrowRight, Sparkles, Coins } from 'lucide-react';
import ReceiptModal from './components/ReceiptModal';
import { TransactionData, Currency } from './types';
import { generateTransactionId, getCurrentDateTime, getCurrencySymbol } from './utils';

const App: React.FC = () => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [receiptData, setReceiptData] = useState<TransactionData | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !amount) return;

    const newTransaction: TransactionData = {
      id: generateTransactionId(),
      name,
      amount,
      currency,
      timestamp: getCurrentDateTime(),
      status: 'Success'
    };

    setReceiptData(newTransaction);
  };

  const handleReset = () => {
    setReceiptData(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-1/2 bg-blue-600 -z-10 rounded-b-[100px] opacity-10 blur-3xl"></div>
      
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-3xl shadow-xl shadow-blue-200 mb-4 transform -rotate-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">QuickReceipt</h1>
          <p className="text-gray-500 font-medium">Generate transaction proof instantly</p>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-[40px] shadow-2xl p-8 border border-gray-100 relative overflow-hidden">
          {/* Subtle Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16"></div>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-bold text-gray-700 ml-1">
                Recipient Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <CreditCard className="w-5 h-5" />
                </div>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Enter name (e.g. John Doe)"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-semibold text-gray-800 placeholder:text-gray-300"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700 ml-1">
                Currency
              </label>
              <div className="flex gap-3 p-1 bg-gray-50 rounded-2xl border border-gray-100">
                <button
                  type="button"
                  onClick={() => setCurrency('USD')}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all ${
                    currency === 'USD' 
                    ? 'bg-white text-blue-600 shadow-sm border border-blue-50' 
                    : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  $ Dollar
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('ETB')}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all ${
                    currency === 'ETB' 
                    ? 'bg-white text-blue-600 shadow-sm border border-blue-50' 
                    : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  Br ETB
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="amount" className="block text-sm font-bold text-gray-700 ml-1">
                Transaction Amount
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 font-bold text-lg">
                  {getCurrencySymbol(currency)}
                </div>
                <input
                  id="amount"
                  type="number"
                  step="0.01"
                  required
                  placeholder="0.00"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all font-black text-gray-800 text-xl placeholder:text-gray-300"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gray-900 hover:bg-black text-white font-extrabold py-5 px-6 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl hover:shadow-gray-200 active:scale-95 group"
            >
              Generate Receipt
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 flex items-center justify-center gap-6 text-gray-400 grayscale opacity-60">
             <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Secure Pay</span>
             </div>
             <div className="w-px h-4 bg-gray-200"></div>
             <div className="flex items-center gap-2">
                <Coins className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Instant</span>
             </div>
          </div>
        </div>

        {/* Footer info */}
        <p className="mt-8 text-center text-gray-400 text-xs font-medium max-w-[280px] mx-auto leading-relaxed">
          Create mock transaction receipts for demonstration and UI testing purposes.
        </p>
      </div>

      {/* Modal Backdrop / Receipt View */}
      {receiptData && (
        <ReceiptModal data={receiptData} onClose={handleReset} />
      )}
    </div>
  );
};

export default App;
