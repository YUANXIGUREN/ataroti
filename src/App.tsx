import { useState, useEffect } from 'react';
import { TarotDraw, AstroDiceDraw } from './types';
import CosmicBackground from './components/CosmicBackground';
import DailyDrawTab from './components/DailyDrawTab';
import SpreadDivinationTab from './components/SpreadDivinationTab';
import AstroDiceTab from './components/AstroDiceTab';
import HistorySidebar from './components/HistorySidebar';
import DonationBox from './components/DonationBox';
import { Sparkles, Moon, Sun, Compass, Star, BookOpen, Dice5, History } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'daily' | 'spread' | 'dice'>('daily');
  
  // Local history databases loaded from localStorage
  const [tarotHistory, setTarotHistory] = useState<TarotDraw[]>([]);
  const [diceHistory, setDiceHistory] = useState<AstroDiceDraw[]>([]);

  // Selection state when user clicks on a historical card to re-view it
  const [activePreSelectedTarot, setActivePreSelectedTarot] = useState<TarotDraw | null>(null);
  const [activePreSelectedDice, setActivePreSelectedDice] = useState<AstroDiceDraw | null>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const storedTarot = localStorage.getItem('astro_tarot_history_v1');
      const storedDice = localStorage.getItem('astro_dice_history_v1');
      if (storedTarot) setTarotHistory(JSON.parse(storedTarot));
      if (storedDice) setDiceHistory(JSON.parse(storedDice));
    } catch (e) {
      console.error('Failed to load drawing records from localStorage:', e);
    }
  }, []);

  // Save updates helper
  const handleSaveTarotRecord = (newRecord: TarotDraw) => {
    const updated = [newRecord, ...tarotHistory];
    setTarotHistory(updated);
    localStorage.setItem('astro_tarot_history_v1', JSON.stringify(updated));
  };

  const handleSaveDiceRecord = (newRecord: AstroDiceDraw) => {
    const updated = [newRecord, ...diceHistory];
    setDiceHistory(updated);
    localStorage.setItem('astro_dice_history_v1', JSON.stringify(updated));
  };

  // Re-load / Review item from history
  const handleSelectTarotHistory = (draw: TarotDraw) => {
    setActivePreSelectedTarot(draw);
    setActivePreSelectedDice(null);
    setActiveTab('daily'); // Switch tab to review beautifully
    
    // Smooth scroll page back to center top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDiceHistory = (draw: AstroDiceDraw) => {
    setActivePreSelectedDice(draw);
    setActivePreSelectedTarot(null);
    setActiveTab('dice'); // Switch tab to review beautifully
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Item removal
  const handleDeleteTarot = (id: string) => {
    const filtered = tarotHistory.filter(t => t.id !== id);
    setTarotHistory(filtered);
    localStorage.setItem('astro_tarot_history_v1', JSON.stringify(filtered));
    if (activePreSelectedTarot?.id === id) setActivePreSelectedTarot(null);
  };

  const handleDeleteDice = (id: string) => {
    const filtered = diceHistory.filter(d => d.id !== id);
    setDiceHistory(filtered);
    localStorage.setItem('astro_dice_history_v1', JSON.stringify(filtered));
    if (activePreSelectedDice?.id === id) setActivePreSelectedDice(null);
  };

  // Database clearing
  const handleClearAllHistory = () => {
    if (window.confirm('您确定要永远抹去这些心灵之碑的印记记录吗？此操作无法撤销。')) {
      setTarotHistory([]);
      setDiceHistory([]);
      localStorage.removeItem('astro_tarot_history_v1');
      localStorage.removeItem('astro_dice_history_v1');
      setActivePreSelectedTarot(null);
      setActivePreSelectedDice(null);
    }
  };

  // Clear current looking record
  const handleClearPreselectedTarot = () => setActivePreSelectedTarot(null);
  const handleClearPreselectedDice = () => setActivePreSelectedDice(null);

  return (
    <div className="min-h-screen text-slate-100 font-sans relative overflow-x-hidden flex flex-col justify-between">
      
      {/* Background and ambient stars particle dynamic tracker */}
      <CosmicBackground />

      <header className="relative z-20 border-b border-amber-500/10 backdrop-blur-md bg-neutral-950/20 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo Brand Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 via-indigo-900 to-amber-700 border border-amber-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.2)] animate-pulse">
              <Moon className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <h1 className="text-lg font-serif font-medium tracking-widest text-amber-100 flex items-center gap-1.5">
                塔罗疗愈与占星骰子
                <span className="text-[10px] font-mono font-normal px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  AI 疗愈工坊
                </span>
              </h1>
              <p className="text-[10px] text-neutral-400 font-serif tracking-wider mt-0.5">
                探寻潜意识的生命原野 · 寻获群星深处的灵性心流解药
              </p>
            </div>
          </div>

          {/* Navigation Tabs Controller */}
          <div className="flex items-center gap-1.5 bg-neutral-950/60 p-1 rounded-xl border border-neutral-800">
            <button
              onClick={() => {
                setActiveTab('daily');
                handleClearPreselectedTarot();
                handleClearPreselectedDice();
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-serif tracking-wider transition-all ${
                activeTab === 'daily' && !activePreSelectedTarot
                  ? 'bg-amber-600 font-bold text-amber-50 shadow-md'
                  : 'text-neutral-400 hover:text-amber-200'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              每日一牌 (Daily Oracle)
            </button>

            <button
              onClick={() => {
                setActiveTab('spread');
                handleClearPreselectedTarot();
                handleClearPreselectedDice();
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-serif tracking-wider transition-all ${
                activeTab === 'spread'
                  ? 'bg-amber-600 font-bold text-amber-50 shadow-md'
                  : 'text-neutral-400 hover:text-amber-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              牌阵占问 (Tarot Spread)
            </button>

            <button
              onClick={() => {
                setActiveTab('dice');
                handleClearPreselectedTarot();
                handleClearPreselectedDice();
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-serif tracking-wider transition-all ${
                activeTab === 'dice' && !activePreSelectedDice
                  ? 'bg-indigo-650 font-bold text-indigo-100 shadow-md border-indigo-500/10 border'
                  : 'text-neutral-400 hover:text-amber-200'
              }`}
            >
              <Dice5 className="w-3.5 h-3.5" />
              占星骰子 (Astro Dice)
            </button>
          </div>

        </div>
      </header>

      {/* Main Layout containing Tabs and Right records Database Sidebar */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-4 py-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Core Divination Tab Outlet Box */}
        <div className="lg:col-span-3 flex flex-col gap-8">
          
          {/* Daily Draw review overlay banner */}
          {activePreSelectedTarot && activeTab === 'daily' && (
            <div className="bg-amber-950/20 border border-amber-500/30 rounded-xl p-3 flex justify-between items-center text-xs text-amber-300 font-serif">
              <span>🔍 正在重新审阅您的历史档案记录：<strong>{activePreSelectedTarot.question || '每日抽牌引印'}</strong></span>
              <button 
                onClick={handleClearPreselectedTarot}
                className="bg-amber-600 text-amber-50 px-2 py-1 rounded text-[10px]"
              >
                退出审阅，重新抽取
              </button>
            </div>
          )}

          {/* Astro Dice review overlay banner */}
          {activePreSelectedDice && activeTab === 'dice' && (
            <div className="bg-indigo-950/20 border border-indigo-500/30 rounded-xl p-3 flex justify-between items-center text-xs text-indigo-300 font-serif">
              <span>🔍 正在重新审阅您的历史骰子答案：<strong>“{activePreSelectedDice.question}”</strong></span>
              <button 
                onClick={handleClearPreselectedDice}
                className="bg-indigo-600 text-indigo-50 px-2 py-1 rounded text-[10px]"
              >
                退出审阅，重新摇骰
              </button>
            </div>
          )}

          {/* Active Tab rendering */}
          {activeTab === 'daily' && (
            <DailyDrawTab 
              onSaveRecord={handleSaveTarotRecord} 
              activePreSelected={activePreSelectedTarot}
              onClearPreSelected={handleClearPreselectedTarot}
            />
          )}

          {activeTab === 'spread' && (
            <SpreadDivinationTab 
              onSaveRecord={handleSaveTarotRecord}
              activePreSelected={activePreSelectedTarot}
              onClearPreSelected={handleClearPreselectedTarot}
            />
          )}

          {activeTab === 'dice' && (
            <AstroDiceTab 
              onSaveRecord={handleSaveDiceRecord}
              activePreSelected={activePreSelectedDice}
              onClearPreSelected={handleClearPreselectedDice}
            />
          )}


        </div>

        {/* Local database history grid (sidebar) */}
        <div className="lg:col-span-1 flex flex-col gap-6 h-fit">
          <HistorySidebar
            tarotHistory={tarotHistory}
            diceHistory={diceHistory}
            onSelectTarot={handleSelectTarotHistory}
            onSelectDice={handleSelectDiceHistory}
            onClearAll={handleClearAllHistory}
            onDeleteTarot={handleDeleteTarot}
            onDeleteDice={handleDeleteDice}
          />
          <DonationBox className="w-full" />
        </div>

      </main>

      {/* Absolute Legal Disclaimer and Defense Warning Grid Block */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 mt-12 mb-4 animate-fade-in w-full">
        <div className="bg-neutral-950/80 border border-neutral-900 rounded-2xl p-6 md:p-8 backdrop-blur-md text-left space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-neutral-900">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <h3 className="text-xs font-serif font-semibold text-amber-200 tracking-wider">
              🛡️ 绿色健康文明公约与免责健康声明
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-[11px] text-neutral-400 font-serif leading-relaxed">
            
            {/* Column 1 */}
            <div className="space-y-1.5 md:border-r border-neutral-900 pb-4 md:pb-0 md:pr-4">
              <span className="text-amber-400 font-bold block">1. 仅限娱乐参考 · 非心理医疗</span>
              <p>
                本站所有卡牌与骰印的解读均系模型结合经典韦特传统象征即时生成。服务<strong>仅限个人心灵娱乐与温柔的情绪陪伴，绝非专业心理咨询、诊断或临床治疗</strong>。若您面临强烈的心理困扰或遭遇精神健康问题，请务必前往国家正规医院开展心理检测和执业医师门诊，不可依赖或替代任何医学治疗。
              </p>
            </div>

            {/* Column 2 */}
            <div className="space-y-1.5 md:border-r border-neutral-900 pb-4 md:pb-0 md:pr-4">
              <span className="text-amber-400 font-bold block">2. 拒绝封建迷信 · 理性看待事物</span>
              <p>
                本站坚决倡导辩证唯物主义与现代科学世界观，认为<b>塔罗=心灵交互工具 + 情绪能量投射</b>。问答生成具有完全随机性和娱乐性，<strong>绝对不构成、亦不能预测任何精准的生死大运、人生大考、违法诉讼利益、博彩及特定财运走向</strong>。请秉持健康科学的理性心态，做自己人生的主宰者。
              </p>
            </div>

            {/* Column 3 */}
            <div className="space-y-1.5">
              <span className="text-amber-400 font-bold block">3. 严禁违规恶用 · 绿色净网防护</span>
              <p>
                本站严格履行信息安全标准：① <b>严禁并拦截</b>任何侵害他人名誉、带有封建诈骗敛财、引流低俗色情、组织邪教或煽动违法犯罪的负面性提问。② 本站为个人兴趣沙盒，无多级充值诱导或恶意扣费机制。若有异议、意见，请通过预设反馈邮箱理性沟通。我们将全力维护绿色安全、文明客观的网络生态。
              </p>
            </div>

          </div>

          <div className="bg-neutral-905 p-3 rounded-lg text-[10px] text-neutral-500 text-center font-serif leading-relaxed flex items-center justify-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>提醒：本站历史记录完美隔离！数据只由您当前的<b>浏览器本地缓存 (LocalStorage)</b> 持有和删除。绝不存在任何云端存储、也没有任何第三方能看到，保障绝对的提问匿名隐私权。</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-neutral-900 py-6 text-center text-xs text-neutral-600 font-serif mt-12 bg-neutral-950/20 backdrop-blur-sm">
        <p className="tracking-wide">
          © 2026 塔罗疗愈与占星骰子工坊 · 荣格深度心理学心流指导
        </p>
        <p className="text-[10px] text-neutral-700 font-mono mt-1">
          Each seed contains the universe. Designed with high-contrast celestial aesthetics.
        </p>
      </footer>

    </div>
  );
}
