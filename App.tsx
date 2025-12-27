import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Crown, 
  ShoppingBag, 
  User as UserIcon, 
  Banana, 
  Gift, 
  Menu, 
  LogOut, 
  ChevronRight,
  Sparkles,
  Instagram,
  Twitter
} from 'lucide-react';
import { Button } from './components/Button';
import { ContentCard } from './components/ContentCard';
import { UnlockModal } from './components/UnlockModal';
import { RechargeModal } from './components/RechargeModal';
import { User, ContentItem, ViewState, ProductItem } from './types';

// --- MOCK DATA ---
const MOCK_USER_INITIAL: User = {
  id: 'u1',
  username: 'FanBoy_99',
  avatar: 'https://picsum.photos/seed/user/100/100',
  bananaBalance: 25, // Initial free coins
  unlockedContentIds: ['c1'], // Some free content is unlocked by default or logic
  isVip: false,
};

const CONTENT_DB: ContentItem[] = [
  { id: 'c1', type: 'image', thumbnailUrl: 'https://picsum.photos/seed/bobo1/400/500', title: 'Sunday Morning ☀️', description: 'Just woke up...', isLocked: false, price: 0, likes: 1240 },
  { id: 'c2', type: 'image', thumbnailUrl: 'https://picsum.photos/seed/bobo2/400/500', title: 'Beach Day Teaser 🏖️', description: 'Fun in the sun', isLocked: false, price: 0, likes: 3500 },
  { id: 'c3', type: 'image', thumbnailUrl: 'https://picsum.photos/seed/fashion/400/500', title: 'Exclusive: Black Dress', description: 'Full set available', isLocked: true, price: 50, likes: 8900 },
  { id: 'c4', type: 'video', thumbnailUrl: 'https://picsum.photos/seed/dance/400/500', title: 'Private Dance Practice', description: 'Behind the scenes', isLocked: true, price: 100, likes: 12000 },
  { id: 'c5', type: 'image', thumbnailUrl: 'https://picsum.photos/seed/glam/400/500', title: 'Studio Session V2', description: 'High res wallpapers', isLocked: true, price: 30, likes: 4500 },
  { id: 'c6', type: 'video', thumbnailUrl: 'https://picsum.photos/seed/vlog/400/500', title: 'My Secret Routine 🤫', description: 'Vlog for members', isLocked: true, price: 80, likes: 6700 },
];

const PRODUCTS: ProductItem[] = [
  { id: 'p1', name: 'BOBO Signature Tee', priceCNY: 199, priceBanana: 199, imageUrl: 'https://picsum.photos/seed/shirt/300/300', category: 'Clothing' },
  { id: 'p2', name: 'Limited Edition Mug', priceCNY: 89, priceBanana: 89, imageUrl: 'https://picsum.photos/seed/mug/300/300', category: 'Home' },
  { id: 'p3', name: 'Signed Polaroid', priceCNY: 299, priceBanana: 299, imageUrl: 'https://picsum.photos/seed/pola/300/300', category: 'Collectibles' },
];

function App() {
  // State
  const [view, setView] = useState<ViewState>(ViewState.LOGIN);
  const [user, setUser] = useState<User | null>(null);
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const [showRecharge, setShowRecharge] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Handlers
  const handleLogin = () => {
    setIsLoggingIn(true);
    // Simulating login API call
    setTimeout(() => {
      setUser(MOCK_USER_INITIAL);
      setView(ViewState.HOME);
      setIsLoggingIn(false);
    }, 1500);
  };

  const handleLogout = () => {
    setUser(null);
    setView(ViewState.LOGIN);
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleContentClick = (item: ContentItem) => {
    // Safe check for unlocked content even if user state is in flux
    const isUnlocked = !item.isLocked || (user?.unlockedContentIds?.includes(item.id) ?? false);
    
    if (isUnlocked) {
      showNotification(`Viewing: ${item.title}`);
      // In a real app, this would open a full-screen media viewer
    } else {
      setSelectedContent(item);
    }
  };

  const handleUnlockConfirm = () => {
    if (!selectedContent || !user) return;

    if (user.bananaBalance >= selectedContent.price) {
      // Deduct balance and unlock
      const newBalance = user.bananaBalance - selectedContent.price;
      const newUnlocked = [...user.unlockedContentIds, selectedContent.id];
      
      setUser({
        ...user,
        bananaBalance: newBalance,
        unlockedContentIds: newUnlocked
      });
      
      setSelectedContent(null);
      showNotification(`Successfully unlocked! -${selectedContent.price} 🍌`);
    } else {
      // Should handle in modal, but double check here
      setSelectedContent(null);
      setShowRecharge(true);
    }
  };

  const handleRecharge = (amount: number, cost: number) => {
    if (!user) return;
    
    // Simulate payment processing
    setTimeout(() => {
      setUser({
        ...user,
        bananaBalance: user.bananaBalance + amount
      });
      setShowRecharge(false);
      showNotification(`Recharge Successful! +${amount} 🍌`);
    }, 1000);
  };

  // --- VIEWS ---

  const LoginView = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden animate-in fade-in duration-500">
      {/* Background Image with Blur */}
      <div className="absolute inset-0 z-0">
         <img src="https://picsum.photos/seed/bobo_hero/1080/1920" className="w-full h-full object-cover opacity-40 blur-sm" alt="bg" />
         <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-zinc-900/90 to-zinc-950"></div>
      </div>

      <div className="relative z-10 w-full max-w-sm text-center space-y-8">
        <div className="space-y-2">
           <h1 className="text-5xl font-bold tracking-tighter text-banana-gradient drop-shadow-lg">BOBO</h1>
           <p className="text-zinc-400 tracking-[0.2em] text-sm uppercase">Official Fan Club</p>
        </div>

        <div className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 p-8 rounded-3xl shadow-2xl">
          <div className="space-y-4">
             <Button fullWidth size="lg" onClick={handleLogin} isLoading={isLoggingIn}>
               登录
             </Button>
             <Button variant="secondary" fullWidth size="lg" onClick={handleLogin} isLoading={isLoggingIn}>
               Bilibili 账号登录
             </Button>
          </div>
          <p className="mt-6 text-xs text-zinc-500">
            登录即代表同意 <span className="underline">用户协议</span> 和 <span className="underline">隐私政策</span>
          </p>
        </div>
      </div>
    </div>
  );

  const HomeView = () => (
    <div className="space-y-8 pb-24">
      {/* Hero Section */}
      <section className="relative h-[60vh] rounded-3xl overflow-hidden mx-4 mt-4 shadow-2xl">
        <img 
          src="https://picsum.photos/seed/bobo_hero2/800/1000" 
          alt="BOBO Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-8">
           <div className="inline-block bg-yellow-500 text-black font-bold px-3 py-1 rounded-full text-xs mb-3">
             NEW ARRIVAL
           </div>
           <h2 className="text-4xl font-bold text-white mb-2">Summer Vibes 🏖️</h2>
           <p className="text-zinc-300 mb-6 max-w-xs">Check out my latest vlog from Sanya! Exclusive for members only.</p>
           <Button onClick={() => setView(ViewState.VIP)}>
             前往会员专区 <ChevronRight size={16} className="ml-1"/>
           </Button>
        </div>
      </section>

      {/* Free Content */}
      <section className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">免费体验</h3>
          <span className="text-xs text-zinc-500">Public Gallery</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {CONTENT_DB.filter(c => !c.isLocked).map(item => (
            <ContentCard 
              key={item.id} 
              item={item} 
              isUnlocked={true} 
              onClick={() => handleContentClick(item)} 
            />
          ))}
        </div>
      </section>
      
      {/* CTA Banner */}
      <section className="px-4">
        <div className="banana-gradient rounded-2xl p-6 text-black relative overflow-hidden cursor-pointer" onClick={() => setShowRecharge(true)}>
          <div className="relative z-10">
            <h3 className="font-bold text-2xl mb-1">首充福利 🎁</h3>
            <p className="text-sm font-medium opacity-80 mb-4">充 100 送 10 香蕉币</p>
            <div className="inline-flex items-center bg-black/10 px-3 py-1.5 rounded-lg text-sm font-bold">
              立即充值
            </div>
          </div>
          <Banana className="absolute -right-4 -bottom-4 text-black/10 rotate-12" size={120} />
        </div>
      </section>
    </div>
  );

  const VipView = () => (
    <div className="space-y-6 px-4 pt-6 pb-24">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-bold text-banana-gradient flex items-center gap-2">
             <Crown size={24} className="text-yellow-500"/> 会员专区
           </h2>
           <p className="text-zinc-400 text-sm mt-1">解锁更多 BOBO 独家内容</p>
        </div>
        <div className="bg-zinc-800 px-3 py-1 rounded-full border border-zinc-700 flex items-center gap-1.5" onClick={() => setShowRecharge(true)}>
           <Banana size={14} className="text-yellow-500" fill="#FACC15"/>
           <span className="text-sm font-bold">{user?.bananaBalance}</span>
           <div className="w-4 h-4 rounded-full bg-yellow-500 text-black flex items-center justify-center text-[10px] ml-1">+</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {CONTENT_DB.filter(c => c.isLocked).map(item => (
          <ContentCard 
            key={item.id} 
            item={item} 
            isUnlocked={user?.unlockedContentIds?.includes(item.id) || false} 
            onClick={() => handleContentClick(item)} 
          />
        ))}
      </div>
    </div>
  );

  const CustomView = () => (
    <div className="space-y-6 px-4 pt-6 pb-24">
       <div className="text-center mb-8">
         <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-zinc-800 text-pink-500 mb-4">
           <Gift size={32} />
         </div>
         <h2 className="text-2xl font-bold text-white">定制祝福</h2>
         <p className="text-zinc-400 text-sm mt-2 max-w-xs mx-auto">想要 BOBO 亲自为你录制生日祝福或早安视频吗？</p>
       </div>

       <div className="space-y-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex gap-4 cursor-pointer hover:border-yellow-500 transition-colors">
             <div className="w-20 h-20 bg-zinc-800 rounded-xl overflow-hidden shrink-0">
               <img src="https://picsum.photos/seed/cake/200/200" className="w-full h-full object-cover" />
             </div>
             <div className="flex-1">
                <div className="flex justify-between items-start">
                   <h3 className="font-bold text-white">生日祝福视频</h3>
                   <span className="text-yellow-500 font-bold flex items-center gap-1"><Banana size={12}/> 520</span>
                </div>
                <p className="text-xs text-zinc-500 mt-1 line-clamp-2">BOBO 会唱生日快乐歌并说出你的名字。时长约 30-60秒。</p>
                <div className="mt-3 text-xs bg-zinc-800 inline-block px-2 py-1 rounded text-zinc-300">需提前3天预定</div>
             </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex gap-4 cursor-pointer hover:border-yellow-500 transition-colors">
             <div className="w-20 h-20 bg-zinc-800 rounded-xl overflow-hidden shrink-0">
               <img src="https://picsum.photos/seed/wakeup/200/200" className="w-full h-full object-cover" />
             </div>
             <div className="flex-1">
                <div className="flex justify-between items-start">
                   <h3 className="font-bold text-white">专属叫醒铃声</h3>
                   <span className="text-yellow-500 font-bold flex items-center gap-1"><Banana size={12}/> 199</span>
                </div>
                <p className="text-xs text-zinc-500 mt-1 line-clamp-2">定制你的专属起床铃声，每天听见 BOBO 的声音。</p>
             </div>
          </div>
       </div>
       
       <div className="mt-8 bg-zinc-900/50 p-6 rounded-2xl text-center border border-dashed border-zinc-800">
          <Sparkles className="mx-auto text-yellow-500 mb-2" size={24} />
          <h4 className="font-bold text-white text-sm">如何定制？</h4>
          <p className="text-xs text-zinc-500 mt-2">点击上方项目下单 &rarr; 支付香蕉币 &rarr; 填写表单需求 &rarr; 等待交付（通常3-5天）</p>
       </div>
    </div>
  );

  const ShopView = () => (
    <div className="space-y-6 px-4 pt-6 pb-24">
       <div className="flex items-center justify-between">
         <h2 className="text-2xl font-bold text-white flex items-center gap-2">
           <ShoppingBag size={24} className="text-purple-400"/> 周边商店
         </h2>
       </div>

       <div className="grid grid-cols-2 gap-4">
          {PRODUCTS.map(product => (
            <div key={product.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden group">
               <div className="aspect-square relative overflow-hidden">
                 <img src={product.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
               </div>
               <div className="p-3">
                 <div className="text-[10px] text-zinc-500 mb-1">{product.category}</div>
                 <h3 className="font-bold text-white text-sm truncate">{product.name}</h3>
                 <div className="flex items-center justify-between mt-3">
                    <span className="text-yellow-500 font-bold text-sm flex items-center gap-0.5"><Banana size={12}/> {product.priceBanana}</span>
                    <button className="bg-white text-black p-1.5 rounded-lg hover:bg-gray-200">
                      <ShoppingBag size={14} />
                    </button>
                 </div>
               </div>
            </div>
          ))}
       </div>
    </div>
  );

  const ProfileView = () => (
    <div className="px-4 pt-6 pb-24">
       <div className="flex items-center justify-between mb-8">
         <h2 className="text-2xl font-bold text-white">个人中心</h2>
         <Button variant="ghost" size="sm" onClick={handleLogout} className="text-red-500 hover:text-red-400 hover:bg-red-500/10">
           <LogOut size={16} className="mr-1"/> 退出
         </Button>
       </div>

       {/* User Card */}
       <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 mb-6">
          <div className="flex items-center gap-4 mb-6">
             <img src={user?.avatar} className="w-16 h-16 rounded-full border-2 border-yellow-500 p-0.5" alt="avatar" />
             <div>
                <h3 className="font-bold text-xl text-white">{user?.username}</h3>
                <div className="inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded text-[10px] font-bold mt-1 border border-yellow-500/20">
                   <Crown size={10} /> VIP MEMBER
                </div>
             </div>
          </div>

          <div className="bg-zinc-950 rounded-2xl p-4 flex items-center justify-between">
             <div>
               <p className="text-zinc-500 text-xs mb-1">我的钱包</p>
               <div className="text-3xl font-bold text-white flex items-center gap-2">
                 {user?.bananaBalance} <Banana size={20} className="text-yellow-500" fill="#FACC15"/>
               </div>
             </div>
             <Button size="sm" onClick={() => setShowRecharge(true)}>立即充值</Button>
          </div>
       </div>

       {/* Menu List */}
       <div className="space-y-2">
          {['我的订单', '已解锁内容', '联系客服', '用户协议'].map((item, idx) => (
            <button key={idx} className="w-full flex items-center justify-between p-4 bg-zinc-900/50 hover:bg-zinc-800 rounded-xl transition-colors text-left border border-zinc-800/50">
               <span className="text-sm font-medium text-zinc-300">{item}</span>
               <ChevronRight size={16} className="text-zinc-600"/>
            </button>
          ))}
       </div>

       <div className="mt-12 flex justify-center gap-6">
          <Instagram className="text-zinc-600 hover:text-white cursor-pointer transition-colors" />
          <Twitter className="text-zinc-600 hover:text-white cursor-pointer transition-colors" />
       </div>
       <p className="text-center text-zinc-700 text-[10px] mt-6">BOBO LOVE YOU © 2024. All rights reserved.</p>
    </div>
  );

  // --- MAIN RENDER ---

  if (view === ViewState.LOGIN) return <LoginView />;

  return (
    <div className="min-h-screen bg-black text-white max-w-md mx-auto relative shadow-2xl overflow-hidden border-x border-zinc-900">
      
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-zinc-900">
        <div className="text-lg font-bold tracking-tight text-banana-gradient">BOBO.LOVE</div>
        <div className="flex items-center gap-3">
          <button className="bg-zinc-900 px-2 py-1 rounded-full flex items-center gap-1 border border-zinc-800" onClick={() => setShowRecharge(true)}>
             <Banana size={14} className="text-yellow-500" fill="#FACC15" />
             <span className="text-xs font-bold">{user?.bananaBalance}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="min-h-screen" key={view}>
        {/* We use a key on main to trigger animations when view changes */}
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            {view === ViewState.HOME && <HomeView />}
            {view === ViewState.VIP && <VipView />}
            {view === ViewState.CUSTOM && <CustomView />}
            {view === ViewState.SHOP && <ShopView />}
            {view === ViewState.PROFILE && <ProfileView />}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-lg border-t border-zinc-800 max-w-md mx-auto">
        <div className="flex items-center justify-around p-2">
          <button onClick={() => setView(ViewState.HOME)} className={`flex flex-col items-center p-2 rounded-xl transition-all ${view === ViewState.HOME ? 'text-yellow-500' : 'text-zinc-500 hover:text-zinc-300'}`}>
            <Home size={22} fill={view === ViewState.HOME ? "currentColor" : "none"} />
            <span className="text-[10px] font-medium mt-1">首页</span>
          </button>
          <button onClick={() => setView(ViewState.VIP)} className={`flex flex-col items-center p-2 rounded-xl transition-all ${view === ViewState.VIP ? 'text-yellow-500' : 'text-zinc-500 hover:text-zinc-300'}`}>
            <Crown size={22} fill={view === ViewState.VIP ? "currentColor" : "none"} />
            <span className="text-[10px] font-medium mt-1">会员</span>
          </button>
          <div className="relative -top-6">
             <button onClick={() => setView(ViewState.CUSTOM)} className="w-14 h-14 rounded-full banana-gradient flex items-center justify-center shadow-lg shadow-yellow-500/20 text-black transform active:scale-95 transition-transform border-4 border-black">
               <Gift size={24} fill="black" />
             </button>
          </div>
          <button onClick={() => setView(ViewState.SHOP)} className={`flex flex-col items-center p-2 rounded-xl transition-all ${view === ViewState.SHOP ? 'text-yellow-500' : 'text-zinc-500 hover:text-zinc-300'}`}>
            <ShoppingBag size={22} fill={view === ViewState.SHOP ? "currentColor" : "none"} />
            <span className="text-[10px] font-medium mt-1">周边</span>
          </button>
          <button onClick={() => setView(ViewState.PROFILE)} className={`flex flex-col items-center p-2 rounded-xl transition-all ${view === ViewState.PROFILE ? 'text-yellow-500' : 'text-zinc-500 hover:text-zinc-300'}`}>
            <UserIcon size={22} fill={view === ViewState.PROFILE ? "currentColor" : "none"} />
            <span className="text-[10px] font-medium mt-1">我的</span>
          </button>
        </div>
      </nav>

      {/* Modals & Overlays */}
      {selectedContent && user && (
        <UnlockModal 
          content={selectedContent}
          user={user}
          onConfirm={handleUnlockConfirm}
          onClose={() => setSelectedContent(null)}
          onRecharge={() => {
            setSelectedContent(null);
            setShowRecharge(true);
          }}
        />
      )}

      {showRecharge && (
        <RechargeModal 
          onClose={() => setShowRecharge(false)}
          onRecharge={handleRecharge}
        />
      )}

      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4">
           <div className="bg-zinc-800/90 backdrop-blur border border-yellow-500/20 text-white px-4 py-2 rounded-full shadow-xl flex items-center gap-2 text-sm font-medium">
             <Sparkles size={14} className="text-yellow-500" /> {notification}
           </div>
        </div>
      )}

    </div>
  );
}

export default App;