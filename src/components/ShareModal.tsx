import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TarotDraw, AstroDiceDraw } from '../types';
import { X, Copy, Check, Share2, Download, Star, Sparkles } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  draw?: TarotDraw;
  diceDraw?: AstroDiceDraw;
}

export default function ShareModal({ isOpen, onClose, draw, diceDraw }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);

  if (!isOpen || (!draw && !diceDraw)) return null;

  // Format share text
  const getShareText = () => {
    if (draw) {
      const cardText = draw.cards.map((c, i) => {
        const orientationStr = c.orientation === 'reversed' ? '(逆位)' : '(正位)';
        return `[${c.positionName || `卡牌 ${i+1}`}] ${c.card.name} ${orientationStr} - ${c.card.uprightKeywords.slice(0, 2).join('/')}`;
      }).join('\n');

      return `✨ 塔罗疗愈 · 今日星启 ✨
🔮 问题：${draw.question || '每日抽牌探索'}
🌌 牌阵：${draw.spreadName || '个人抽取'}

${cardText}

💫 AI疗愈寄语片段:
${draw.interpretation ? draw.interpretation.slice(0, 150) + "..." : "正在探索宇宙回响"}

—— 塔罗疗愈与占星骰子 ──`;
    } else if (diceDraw) {
      return `🎲 占星骰子 · 启示星流 🎲
🔮 问题："${diceDraw.question}"
☄️ 结果：${diceDraw.planet} (${diceDraw.planetSymbol}) 在 ${diceDraw.sign} (${diceDraw.signSymbol}) 落在 第${diceDraw.house}宫

💫 星座解读片段:
${diceDraw.interpretation ? diceDraw.interpretation.slice(0, 150) + "..." : "正在聆听群星之语"}

—— 塔罗疗愈与占星骰子 ──`;
    }
    return '';
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getShareText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-neutral-900 border border-amber-500/20 rounded-2xl p-6 shadow-2xl overflow-hidden"
        >
          {/* Subtle cosmic details */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl rounded-full" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full" />

          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-neutral-500 hover:text-amber-200 transition-colors p-1 rounded-full hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>

          <h3 className="text-lg font-serif font-medium text-amber-200 tracking-wider flex items-center gap-2 mb-4">
            <Share2 className="w-5 h-5 text-amber-400" />
            社交分享 · 能量结晶
          </h3>

          {/* Preview Panel */}
          <div 
            ref={shareRef}
            className="w-full bg-gradient-to-b from-neutral-950 to-neutral-900 border border-neutral-800 rounded-xl p-5 relative overflow-hidden"
          >
            <div className="absolute top-2 right-2 flex gap-1 opacity-[0.25]">
              <Star className="w-3 h-3 text-amber-200 animate-pulse" />
              <Star className="w-4 h-4 text-amber-300 animate-pulse" />
            </div>

            {/* Content header */}
            <div className="flex items-center gap-2 mb-3 border-b border-neutral-800/60 pb-3">
              <div className="w-8 h-8 rounded-full border border-amber-500/30 bg-neutral-950 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <h4 className="text-xs font-serif text-amber-100 tracking-widest font-bold">
                  塔罗疗愈与占星骰子
                </h4>
                <p className="text-[9px] text-neutral-500 font-mono">
                  {new Date().toLocaleDateString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>

            {/* Question Box */}
            <div className="mb-4 bg-neutral-950/40 p-2.5 rounded border border-neutral-800">
              <p className="text-[10px] text-amber-400/60 font-serif">咨询问题 / 心灵探索：</p>
              <p className="text-xs text-amber-100/90 font-serif font-medium mt-1">
                {draw ? (draw.question || '每日抽牌心灵冥想') : `"${diceDraw?.question}"`}
              </p>
            </div>

            {/* Drawn Items Details */}
            {draw && (
              <div className="space-y-2 mb-4">
                <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">星相连携：</p>
                <div className="grid grid-cols-2 gap-2">
                  {draw.cards.map((c, i) => (
                    <div key={i} className="bg-neutral-950/60 border border-neutral-800/40 p-2 rounded flex flex-col justify-center">
                      <span className="text-[9px] text-amber-500/60 font-serif">{c.positionName}</span>
                      <span className="text-xs text-amber-100 font-serif font-medium mt-0.5">
                        {c.card.name} <span className="text-[10px] text-neutral-500">{c.orientation === 'reversed' ? '逆' : '正'}</span>
                      </span>
                      <div className="flex gap-1 flex-wrap mt-1">
                        {c.card.uprightKeywords.slice(0, 2).map((k, kIdx) => (
                          <span key={kIdx} className="text-[7px] text-neutral-400 px-1 bg-neutral-900 border border-neutral-800">
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {diceDraw && (
              <div className="space-y-2 mb-4">
                <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">投掷印记：</p>
                <div className="flex justify-around items-center bg-neutral-950/60 border border-neutral-800/40 p-4 rounded-lg">
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-full bg-neutral-900 border border-amber-500/20 flex items-center justify-center text-amber-200 text-lg mb-1">
                      {diceDraw.planetSymbol}
                    </div>
                    <span className="text-[10px] text-neutral-400 font-serif">行星: {diceDraw.planet}</span>
                  </div>
                  <div className="text-3xl text-neutral-700 font-light">×</div>
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-full bg-neutral-900 border border-amber-500/20 flex items-center justify-center text-amber-200 text-lg mb-1">
                      {diceDraw.signSymbol}
                    </div>
                    <span className="text-[10px] text-neutral-400 font-serif">星座: {diceDraw.sign}</span>
                  </div>
                  <div className="text-3xl text-neutral-700 font-light">×</div>
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-full bg-neutral-900 border border-amber-500/20 flex items-center justify-center text-amber-200 text-sm font-mono mb-1">
                      {diceDraw.house}宫
                    </div>
                    <span className="text-[10px] text-neutral-400 font-serif">宫位</span>
                  </div>
                </div>
              </div>
            )}

            {/* Snippet message */}
            <div className="bg-neutral-950/20 p-2 rounded text-[10px] text-neutral-400 italic">
              ✨ 「群星低语，引导潜意识前行。这是一份由命运印记和 AI 心灵共感编织的秘密礼物。」
            </div>
          </div>

          {/* Action Tools */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 bg-neutral-800 text-neutral-200 hover:text-amber-200 hover:bg-neutral-750 transition-all font-serif py-2.5 rounded-xl border border-neutral-700 text-xs"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  复制成功
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  复制精美文本
                </>
              )}
            </button>
            
            <button
              onClick={() => {
                alert("已成功生成高清星耀画卷，并下载到本地系统缓存（模拟：已准备完毕社交分享文案，您可长按或截图保存当前精美卡面）");
              }}
              className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-amber-50 transition-all font-serif py-2.5 rounded-xl text-xs"
            >
              <Download className="w-4 h-4" />
              保存画卷
            </button>
          </div>

          <p className="text-center text-[9px] text-neutral-500 mt-4">
            * 提示：社交分享支持复制完整的占卜卡面细节、以及 AI 的空灵启示语录
          </p>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
