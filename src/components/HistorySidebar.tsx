import { TarotDraw, AstroDiceDraw } from '../types';
import { Trash2, Calendar, FileText, Compass, Sparkles, AlertTriangle, RefreshCw } from 'lucide-react';

interface HistorySidebarProps {
  onSelectTarot: (draw: TarotDraw) => void;
  onSelectDice: (draw: AstroDiceDraw) => void;
  tarotHistory: TarotDraw[];
  diceHistory: AstroDiceDraw[];
  onClearAll: () => void;
  onDeleteTarot: (id: string) => void;
  onDeleteDice: (id: string) => void;
}

export default function HistorySidebar({
  onSelectTarot,
  onSelectDice,
  tarotHistory,
  diceHistory,
  onClearAll,
  onDeleteTarot,
  onDeleteDice,
}: HistorySidebarProps) {
  const hasHistory = tarotHistory.length > 0 || diceHistory.length > 0;

  const formatDate = (ms: number) => {
    return new Date(ms).toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="w-full h-full bg-neutral-900/50 border border-amber-500/10 backdrop-blur-xl rounded-2xl p-5 flex flex-col justify-between overflow-hidden">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-neutral-800">
        <div>
          <h3 className="text-sm font-serif font-medium text-amber-200 tracking-wider flex items-center gap-1.5">
            <Compass className="w-4.5 h-4.5 text-amber-400 animate-spin-slow" />
            心灵星碑 (记录数据库)
          </h3>
          <p className="text-[10px] text-neutral-500 font-mono mt-0.5">
            设备本机持久化占卜轨迹
          </p>
        </div>
        
        {hasHistory && (
          <button 
            onClick={onClearAll}
            className="text-[10px] text-rose-400/70 hover:text-rose-400 font-serif flex items-center gap-1 transition-colors bg-rose-950/20 px-2 py-1 rounded hover:bg-rose-950/40 border border-rose-500/15"
          >
            <Trash2 className="w-3 h-3" />
            清空历史
          </button>
        )}
      </div>

      {/* Privacy Guarantee Box */}
      <div className="mt-3 p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl text-[10.5px] text-neutral-400 leading-relaxed font-serif">
        <span className="text-amber-300 font-semibold block mb-0.5">🔐 隐私保密与隔离声明</span>
        所有求问与卡牌历史仅通过「<b>浏览器本地缓存 (LocalStorage)</b>」存储在您当前使用的这台设备中。数据<b>不通过云端服务器或共享数据库</b>，没有任何人（包括本站、站长、或任何其他访问者）能够查看到您的任何占卜内容。您的心声绝对私密安全。
      </div>

      {/* History Lists */}
      <div className="flex-1 overflow-y-auto py-4 space-y-6 max-h-[500px] scrollbar-thin">
        {!hasHistory ? (
          <div className="h-40 flex flex-col items-center justify-center text-center p-4">
            <Sparkles className="w-8 h-8 text-neutral-700 mb-2 animate-pulse" />
            <p className="text-xs text-neutral-500 font-serif">您尚且没有铸就任何星宿记录</p>
            <p className="text-[10px] text-neutral-600 font-serif mt-1">抽取每日一牌或提出疑惑占卜，答案将永久寄存并可随时在此查阅</p>
          </div>
        ) : (
          <>
            {/* Tarot entries */}
            {tarotHistory.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-[10px] font-mono text-amber-500/40 tracking-widest uppercase">
                  ✦ 塔罗抽演记录 ({tarotHistory.length})
                </p>
                <div className="space-y-2">
                  {tarotHistory.map((th) => (
                    <div 
                      key={th.id}
                      className="group relative bg-neutral-950/60 border border-neutral-800/80 rounded-xl p-3 hover:border-amber-500/30 hover:bg-neutral-950/95 transition-all text-left"
                    >
                      <div className="flex justify-between items-start">
                        <button 
                          onClick={() => onSelectTarot(th)}
                          className="flex-1 text-left"
                        >
                          <span className="inline-block px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 font-serif text-[8px] mb-1.5">
                            {th.spreadName || '自由抽取'}
                          </span>
                          <h4 className="text-xs font-serif font-medium text-amber-100 group-hover:text-amber-300 transition-colors truncate max-w-[160px]">
                            {th.question || '每日心灵引印'}
                          </h4>
                          <p className="text-[9px] text-neutral-500 font-mono flex items-center gap-1 mt-1">
                            <Calendar className="w-3 h-3" /> {formatDate(th.timestamp)}
                          </p>
                          <div className="flex gap-1.5 mt-2 overflow-hidden">
                            {th.cards.map((c, cIdx) => (
                              <span key={cIdx} className="text-[8px] border border-neutral-800 bg-neutral-900 text-neutral-400 px-1 py-0.5 rounded shrink-0">
                                {c.card.name}{c.orientation === 'reversed' ? '·逆' : '·正'}
                              </span>
                            ))}
                          </div>
                        </button>
                        
                        <button 
                          onClick={() => onDeleteTarot(th.id)}
                          className="opacity-0 group-hover:opacity-100 text-neutral-500 hover:text-rose-400 hover:bg-rose-950/20 p-1.5 rounded transition-all ml-1 border border-transparent hover:border-rose-500/10"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Astrology Dice entries */}
            {diceHistory.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-[10px] font-mono text-amber-500/40 tracking-widest uppercase">
                  ✦ 占星骰问记录 ({diceHistory.length})
                </p>
                <div className="space-y-2">
                  {diceHistory.map((dh) => (
                    <div 
                      key={dh.id}
                      className="group relative bg-neutral-950/60 border border-neutral-800/80 rounded-xl p-3 hover:border-amber-500/30 hover:bg-neutral-950/95 transition-all text-left"
                    >
                      <div className="flex justify-between items-start">
                        <button 
                          onClick={() => onSelectDice(dh)}
                          className="flex-1 text-left"
                        >
                          <span className="inline-block px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 font-serif text-[8px] mb-1.5">
                            星罗骰子
                          </span>
                          <h4 className="text-xs font-serif font-medium text-amber-100 group-hover:text-amber-300 transition-colors truncate max-w-[160px]">
                            "{dh.question}"
                          </h4>
                          <p className="text-[9px] text-neutral-500 font-mono flex items-center gap-1 mt-1">
                            <Calendar className="w-3 h-3" /> {formatDate(dh.timestamp)}
                          </p>
                          <div className="flex items-center gap-1 mt-2 text-[9px] text-amber-300 bg-neutral-900 border border-neutral-800 px-1.5 py-0.5 rounded-md w-max">
                            <span>{dh.planet} ({dh.planetSymbol})</span>
                            <span className="text-neutral-700">|</span>
                            <span>{dh.sign} ({dh.signSymbol})</span>
                            <span className="text-neutral-700">|</span>
                            <span>{dh.house}宫</span>
                          </div>
                        </button>
                        
                        <button 
                          onClick={() => onDeleteDice(dh.id)}
                          className="opacity-0 group-hover:opacity-100 text-neutral-500 hover:text-rose-400 hover:bg-rose-950/20 p-1.5 rounded transition-all ml-1 border border-transparent hover:border-rose-500/10"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Decorative footer alert */}
      <div className="pt-4 border-t border-neutral-800 flex items-center gap-2 text-[10px] text-neutral-500 leading-normal">
        <AlertTriangle className="w-3.5 h-3.5 text-amber-500/60 shrink-0" />
        <span>记录均存储在您本机的万物流沙中，安全性高，随用随删。</span>
      </div>

    </div>
  );
}
