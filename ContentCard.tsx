import React from 'react';
import { Lock, Play, Image as LucideImage, Banana, Heart } from 'lucide-react';
import { ContentItem } from '../types';

interface ContentCardProps {
  item: ContentItem;
  isUnlocked: boolean;
  onClick: () => void;
}

export const ContentCard: React.FC<ContentCardProps> = ({ item, isUnlocked, onClick }) => {
  return (
    <div 
      className="group relative bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden cursor-pointer hover:border-zinc-700 transition-all duration-300 shadow-lg"
      onClick={onClick}
    >
      <div className="aspect-[4/5] w-full relative overflow-hidden">
        <img 
          src={item.thumbnailUrl} 
          alt={item.title} 
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${!isUnlocked && item.isLocked ? 'blur-xl scale-110 brightness-50' : ''}`}
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
        
        {/* Type Badge */}
        <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg text-white/90 text-xs flex items-center gap-1 border border-white/10">
          {item.type === 'video' ? <Play size={12} fill="white" /> : <LucideImage size={12} />}
          <span>{item.type === 'video' ? 'Video' : 'Photo'}</span>
        </div>

        {/* Locked State Overlay */}
        {!isUnlocked && item.isLocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-4 text-center">
            <div className="w-12 h-12 bg-zinc-900/80 backdrop-blur rounded-full flex items-center justify-center text-yellow-500 mb-3 border border-yellow-500/20 shadow-xl shadow-black/50">
              <Lock size={24} />
            </div>
            <span className="bg-yellow-500 text-black font-bold px-3 py-1 rounded-full text-xs mb-2">
              会员专享
            </span>
            <div className="flex items-center gap-1 text-white font-bold text-lg drop-shadow-md">
              <Banana size={20} fill="#FACC15" className="text-yellow-500" />
              <span>{item.price}</span>
            </div>
            <p className="text-white/70 text-xs mt-2">点击解锁查看</p>
          </div>
        )}

        {/* Content Info (Always visible but dimmed if locked) */}
        <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
          <h4 className="text-white font-medium truncate mb-1 text-sm">{item.title}</h4>
          <div className="flex items-center justify-between text-xs text-zinc-400">
             <span>{item.type === 'video' ? '03:24' : '8 Photos'}</span>
             <div className="flex items-center gap-1">
               <Heart size={12} className={isUnlocked ? "text-red-500 fill-red-500" : ""} />
               <span>{item.likes}</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};