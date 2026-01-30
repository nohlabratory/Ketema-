
import React, { useRef, useState, useEffect } from 'react';
import { Check, X, Wifi, Signal } from 'lucide-react';
import { TransactionData } from '../types';
import { formatCurrency } from '../utils';
import * as htmlToImage from 'html-to-image';

interface ReceiptModalProps {
  data: TransactionData;
  onClose: () => void;
}

const ReceiptModal: React.FC<ReceiptModalProps> = ({ data, onClose }) => {
  const receiptRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);

    const handleResize = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const targetH = 932 + 100;
      const targetW = 430 + 40;
      
      const scaleByHeight = (vh - 100) / 932;
      const scaleByWidth = (vw - 40) / 430;
      
      setScale(Math.min(1, scaleByHeight, scaleByWidth));
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleDownload = async () => {
    if (!receiptRef.current || isDownloading) return;
    setIsDownloading(true);
    
    try {
      const blob = await htmlToImage.toBlob(receiptRef.current, {
        pixelRatio: 3, 
        backgroundColor: '#ffffff',
        width: 430,
        height: 932,
        cacheBust: true,
        style: {
          borderRadius: '0px',
          transform: 'scale(1)',
          transformOrigin: 'top left'
        }
      });

      if (blob) {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = `Receipt_${data.id}.png`;
        link.href = url;
        link.click();
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error('Capture failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const formattedAmount = formatCurrency(data.amount, data.currency);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-3xl transition-opacity duration-300 overflow-hidden">
      {/* UI Hint */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] pointer-events-none animate-pulse">
        Double-click screen to save
      </div>

      <div 
        className="relative flex flex-col items-center transition-all duration-500 ease-out"
        style={{ transform: `scale(${scale})` }}
      >
        {/* iPhone 14 Pro Max Logic Canvas (430pt x 932pt) */}
        <div 
          ref={receiptRef} 
          onDoubleClick={handleDownload}
          className="bg-white receipt-container flex flex-col relative overflow-hidden select-none shadow-[0_50px_100px_rgba(0,0,0,0.8)] cursor-pointer"
          style={{ 
            width: '430px', 
            height: '932px',
            minWidth: '430px', 
            minHeight: '932px',
            borderRadius: isDownloading ? '0px' : '55px',
            fontFamily: "'Inter', sans-serif"
          }}
        >
          {/* iOS Status Bar */}
          <div className="relative w-full px-[36px] pt-[20px] flex justify-between items-start z-20 h-[58px]">
            <div className="w-1/4">
              <span className="text-[17px] font-bold tracking-tight text-black inline-block mt-0.5" style={{ fontFeatureSettings: '"tnum"' }}>
                {currentTime}
              </span>
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 top-[13px] w-[125px] h-[37px] bg-black rounded-[20px] flex items-center justify-end pr-[14px]">
               <div className="w-[8px] h-[8px] bg-[#0c0c0c] rounded-full ring-1 ring-white/5 opacity-80"></div>
            </div>

            <div className="w-1/4 flex justify-end items-center gap-[6px] mt-0.5">
              <Signal className="w-[20px] h-[20px] text-black fill-current" strokeWidth={1.5} />
              <Wifi className="w-[19px] h-[19px] text-black" strokeWidth={2.8} />
              <div className="flex items-center gap-[4px] ml-[2px]">
                <div className="relative w-[27px] h-[13px] border-[1.5px] border-black/30 rounded-[4.5px] p-[1.5px] flex items-center">
                  <div className="h-full bg-black rounded-[1.2px]" style={{ width: '100%' }}></div>
                  <div className="absolute -right-[4px] top-1/2 -translate-y-1/2 w-[2.5px] h-[4.5px] bg-black/30 rounded-r-[1.5px]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Body Content */}
          <div className="flex-grow flex flex-col px-[34px] pt-[45px]">
            {/* Header */}
            <div className="text-center mb-[50px] mt-[25px]">
              <div className="flex justify-center mb-10">
                <div className="relative bg-[#22C55E] p-6 rounded-full shadow-[0_15px_30px_rgba(34,197,94,0.2)] ring-[16px] ring-green-50/70">
                  <Check className="w-16 h-16 text-white" strokeWidth={6} />
                </div>
              </div>
              
              <div className="space-y-4">
                <p className="text-[60px] font-[900] text-gray-950 flex items-center justify-center tracking-tighter leading-none" style={{ fontFeatureSettings: '"tnum"' }}>
                  {formattedAmount}
                </p>
                <div className="inline-flex items-center justify-center px-6 py-2 bg-green-50 rounded-full border border-green-100/50">
                  <h2 className="text-[14px] font-black text-[#16A34A] tracking-wider uppercase">Successful</h2>
                </div>
              </div>
            </div>

            {/* Information Rows */}
            <div className="bg-[#F8FAFC] rounded-[44px] p-9 border border-slate-100 shadow-sm space-y-10">
              <div className="flex justify-between items-center gap-4">
                <span className="text-slate-400 text-[17px] font-bold tracking-tight shrink-0">Transaction time</span>
                <span className="text-slate-900 font-bold text-[17px] text-right" style={{ fontFeatureSettings: '"tnum"' }}>{data.timestamp}</span>
              </div>
              
              <div className="flex justify-between items-center gap-4">
                <span className="text-slate-400 text-[17px] font-bold tracking-tight shrink-0">Transaction type</span>
                <span className="text-slate-900 font-bold text-[17px] text-right">Bank Transfer</span>
              </div>

              <div className="flex justify-between items-start gap-4">
                <span className="text-slate-400 text-[17px] font-bold tracking-tight shrink-0">Transaction number</span>
                <span className="text-slate-900 font-bold text-[17px] text-right break-all leading-tight max-w-[180px]">{data.id}</span>
              </div>

              <div className="flex justify-between items-center gap-4">
                <span className="text-slate-400 text-[17px] font-bold tracking-tight shrink-0">Recipient</span>
                <span className="text-slate-900 font-bold text-[17px] text-right">{data.name}</span>
              </div>

              <div className="pt-10 border-t border-slate-200/50 flex justify-between items-baseline">
                <span className="text-slate-500 text-[19px] font-bold tracking-tight">Total</span>
                <span className="text-gray-950 font-[1000] text-[28px] tracking-tighter" style={{ fontFeatureSettings: '"tnum"' }}>{formattedAmount}</span>
              </div>
            </div>

            <div className="flex-grow"></div>
          </div>

          {/* iOS Home Indicator */}
          <div className="flex justify-center pb-6">
             <div className="w-[138px] h-[5px] bg-slate-200/80 rounded-full"></div>
          </div>
        </div>

        {/* Close button */}
        <div className="mt-8 flex justify-center w-full px-4 max-w-[430px] print:hidden z-30">
          <button 
            onClick={onClose}
            className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-[30px] hover:bg-white/20 transition-all shadow-lg border border-white/20 active:scale-[0.96] flex items-center gap-2 font-bold"
          >
            <X className="w-5 h-5" />
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
