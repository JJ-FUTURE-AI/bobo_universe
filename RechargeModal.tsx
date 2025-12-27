import React from 'react';
import { Button } from './Button';
import { X, Banana, CreditCard } from 'lucide-react';
import { RechargeOption } from '../types';

interface RechargeModalProps {
  onClose: () => void;
  onRecharge: (amount: number, cost: number) => void;
}

const RECHARGE_OPTIONS: RechargeOption[] = [
  { id: '1', amount: 10, priceCNY: 10 },
  { id: '2', amount: 50, priceCNY: 50, bonus: 2 },
  { id: '3', amount: 100, priceCNY: 100, bonus: 10 },
  { id: '4', amount: 500, priceCNY: 500, bonus: 60 },
];

export const RechargeModal: React.FC<RechargeModalProps> = ({ onClose, onRecharge }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-zinc-900 border-t border-zinc-800 sm:border sm:rounded-2xl w-full max-w-md p-6 shadow-2xl h-[80vh] sm:h-auto flex flex-col">
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              充值香蕉币 <Banana className="text-yellow-500" fill="#FACC15" size={20}/>
            </h3>
            <p className="text-zinc-500 text-xs mt-1">1 CNY = 1 香蕉币</p>
          </div>
          <button onClick={onClose} className="p-2 bg-zinc-800 rounded-full hover:bg-zinc-700">
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6 overflow-y-auto flex-1 sm:flex-none">
          {RECHARGE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => onRecharge(opt.amount + (opt.bonus || 0), opt.priceCNY)}
              className="relative group bg-zinc-800 border border-zinc-700 hover:border-yellow-500/50 hover:bg-zinc-800/80 rounded-xl p-4 flex flex-col items-center transition-all text-left"
            >
              {opt.bonus && (
                <div className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg">
                  送 {opt.bonus} 币
                </div>
              )}
              <div className="text-2xl font-bold text-white mb-1">{opt.amount} <span className="text-sm font-normal text-zinc-400">币</span></div>
              <div className="text-yellow-500 font-medium">¥ {opt.priceCNY}</div>
            </button>
          ))}
        </div>

        <div className="mt-auto">
           <div className="bg-zinc-800/50 p-4 rounded-xl mb-4 text-xs text-zinc-400 leading-relaxed">
             <p>说明：香蕉币为虚拟积分，仅限本平台使用。充值后无法退款。支持支付宝支付。</p>
           </div>
           {/* Simulate Payment Provider Logos */}
           <div className="flex items-center justify-center gap-4 opacity-50 mb-2">
             <div className="flex items-center gap-1 text-xs text-blue-400"><div className="w-2 h-2 bg-blue-400 rounded-full"></div> Alipay</div>
             <div className="flex items-center gap-1 text-xs text-green-400"><div className="w-2 h-2 bg-green-400 rounded-full"></div> WeChat</div>
           </div>
        </div>
      </div>
    </div>
  );
};