import React from 'react';
import { Button } from './Button';
import { ShoppingCart, Banana, Lock } from 'lucide-react';
import { ContentItem, User } from '../types';

interface UnlockModalProps {
  content: ContentItem;
  user: User;
  onConfirm: () => void;
  onClose: () => void;
  onRecharge: () => void;
}

export const UnlockModal: React.FC<UnlockModalProps> = ({ content, user, onConfirm, onClose, onRecharge }) => {
  const canAfford = user.bananaBalance >= content.price;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-sm p-6 shadow-2xl relative overflow-hidden">
        {/* Background decorative blob */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center text-yellow-500 mb-2">
            <Lock size={32} />
          </div>
          
          <h3 className="text-xl font-bold text-white">解锁会员专属内容</h3>
          <p className="text-zinc-400 text-sm">
            该内容为会员专享，需要消耗香蕉币进行解锁。
          </p>

          <div className="bg-zinc-800/50 rounded-xl p-4 flex items-center justify-between border border-zinc-700/50">
            <span className="text-zinc-300 text-sm">所需香蕉币</span>
            <div className="flex items-center space-x-1 text-yellow-400 font-bold text-lg">
              <Banana size={20} fill="#FACC15" />
              <span>{content.price}</span>
            </div>
          </div>

          <div className="flex justify-between items-center text-xs text-zinc-500 px-1">
            <span>当前余额</span>
            <span className={`${canAfford ? 'text-green-500' : 'text-red-500'}`}>
              {user.bananaBalance} 币
            </span>
          </div>

          <div className="grid gap-3 pt-2">
            {canAfford ? (
              <Button onClick={onConfirm} fullWidth size="lg">
                立即解锁
              </Button>
            ) : (
              <Button onClick={onRecharge} fullWidth size="lg">
                余额不足，去充值
              </Button>
            )}
            <Button variant="ghost" onClick={onClose} fullWidth>
              暂不需要
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};