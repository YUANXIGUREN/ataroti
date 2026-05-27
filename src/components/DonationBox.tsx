import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeartHandshake, CheckCircle2, Coffee, Mail, ChevronDown, ChevronUp, Star } from 'lucide-react';
import wechatQr from '../assets/wechat-qr.png';
import alipayQr from '../assets/alipay-qr.png';

interface DonationBoxProps {
  className?: string;
}

const RANDOM_AFFINITY_WISDOMS = [
  "愿你被宇宙温柔以待，今日的纠结与迷茫都将化为踏脚石。",
  "幸运星轨契合：吉星眷顾，当前的停滞在今天之后，将迎来柳暗花明。",
  "灵性圆满：你所坚持的那个执念，正在迈向它必然的平衡点。",
  "流金能量复苏：生活领域正被赋予破局的火花，注意抓住直觉！",
  "永恒自爱回归：无需证明给任何人看，你本就是这一叶星宇中最温暖的恒星。",
  "不要怕今天做得不够好，宇宙听到了你的每一声叹息，爱你纯真的灵魂。"
];

export default function DonationBox({ className = '' }: DonationBoxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [payMethod, setPayMethod] = useState<'wechat' | 'alipay'>('wechat');
  const [paySuccess, setPaySuccess] = useState(false);
  const [wisdomIndex] = useState(() => Math.floor(Math.random() * RANDOM_AFFINITY_WISDOMS.length));
  
  const wisdomText = RANDOM_AFFINITY_WISDOMS[wisdomIndex];

  const handleSimulateSuccess = () => {
    setPaySuccess(true);
  };

  return (
    <div className={`w-full bg-neutral-900/40 border border-neutral-850 hover:border-amber-500/10 rounded-xl p-3.5 backdrop-blur-md relative text-left transition-all max-w-2xl mx-auto text-xs ${className}`}>
      
      {/* Discreet static display containing contact and basic info */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-neutral-400 font-serif">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="flex items-center gap-1 text-[11px] text-neutral-500">
            <Mail className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
            定制占卜/合作意见反馈：
            <a href="wechat：yuanxiguren（微信号）" className="text-amber-500/70 hover:text-amber-400 font-mono underline transition-colors">
              wechat：yuanxiguren（微信号）
            </a>
          </span>
        </div>
        
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setPaySuccess(false);
          }}
          className="inline-flex items-center gap-1 text-[10px] text-amber-500/60 hover:text-amber-400 border border-amber-500/10 bg-amber-500/5 hover:bg-amber-500/10 px-2.5 py-1 rounded-md transition-all cursor-pointer font-serif"
        >
          <Coffee className="w-3 h-3 text-amber-500/80" />
          <span>随喜打赏支助</span>
          {isOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>
      </div>

      {/* Expanded Delicate QR Check Section */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden mt-3.5 pt-3.5 border-t border-neutral-850 text-[11px]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              
              {/* Controls */}
              <div className="sm:col-span-7 space-y-3">
                <p className="text-neutral-300 font-serif text-[11px] leading-relaxed">
                  如果您觉得本站直观、具体的现实事件解读帮您解开了眼前的迷茫，欢迎扫码赞助随喜支持！
                </p>
                
                <p className="text-neutral-400 text-[10px] leading-relaxed">
                  由于本站刚起步，为了极简与隐私，采用<b>直接随喜打赏码</b>的方式，网页端不需要指定或冻结任何金额，您可以直接用微信或支付宝扫码，并在您的手机上<b>自由输入任意您想支持的金额</b>。
                </p>

                {/* Subtext info */}
                <div className="p-2.5 bg-neutral-950/40 rounded border border-neutral-900 text-[10px] text-neutral-400 italic">
                  🌟 {wisdomText}
                </div>

                {/* Method choose */}
                <div className="flex gap-2 text-[10px]">
                  <button
                    onClick={() => {
                      setPayMethod('wechat');
                      setPaySuccess(false);
                    }}
                    className={`px-2.5 py-1 rounded border transition-all cursor-pointer ${
                      payMethod === 'wechat' ? 'border-emerald-550 bg-emerald-950 text-emerald-400 font-medium' : 'border-neutral-850 text-neutral-500 hover:border-neutral-800'
                    }`}
                  >
                    微信支付码
                  </button>
                  <button
                    onClick={() => {
                      setPayMethod('alipay');
                      setPaySuccess(false);
                    }}
                    className={`px-2.5 py-1 rounded border transition-all cursor-pointer ${
                      payMethod === 'alipay' ? 'border-sky-550 bg-sky-950 text-sky-400 font-medium' : 'border-neutral-850 text-neutral-500 hover:border-neutral-800'
                    }`}
                  >
                    支付宝码
                  </button>
                </div>
              </div>

              {/* Small QR display */}
              <div className="sm:col-span-5 flex flex-col items-center justify-center p-2.5 bg-neutral-950/60 rounded-xl border border-neutral-850/60">
                {!paySuccess ? (
                  <div className="flex flex-col items-center gap-1.5 text-center w-full">
                    {/* Compact scanning QR placeholder */}
                    <div className={`relative w-28 h-28 p-1 bg-white rounded-lg flex items-center justify-center overflow-hidden border-2 ${
                      payMethod === 'wechat' ? 'border-emerald-500/40' : 'border-sky-500/40'
                    }`}>
                      <div className={`absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent ${
                        payMethod === 'wechat' ? 'via-emerald-400' : 'via-sky-400'
                      } to-transparent animate-[bounce_2s_infinite_ease-in-out] z-10`} />
                      
                      <img
                        src={payMethod === 'wechat' ? wechatQr : alipayQr}
                        alt="Pay QR"
                        className="w-full h-full object-contain rounded"
                      />
                    </div>
                    
                    <div className="text-[10px] text-neutral-400 font-serif flex flex-col items-center">
                      {/* <span className="font-sans text-amber-200 font-semibold tracking-wide">
                        {payMethod === 'wechat' ? '元夕故人 (**童)' : '**童'}
                      </span> */}
                      <span className="text-[9px] text-neutral-500">
                        {payMethod === 'wechat' ? '⭐ 推荐微信扫码 🌟' : '⭐ 支付宝扫码 🌟'}
                      </span>
                    </div>
                    
                    <button
                      onClick={handleSimulateSuccess}
                      className="text-[9px] text-neutral-400 hover:text-amber-300 font-serif border border-neutral-800 hover:border-amber-500/30 px-2 py-0.5 rounded cursor-pointer transition-all"
                    >
                      ☕ 我已完成闪赏
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1 text-center animate-fade-in py-1">
                    <span className="text-amber-400 font-bold font-serif text-[10px] flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 animate-spin-slow" />
                      感恩您的相助支持！
                    </span>
                    <p className="text-[9px] text-neutral-400 leading-normal max-w-[130px] font-serif">
                      星火已注入，愿这份包容与回响，守护您事事顺遂。
                    </p>
                    <button
                      onClick={() => setPaySuccess(false)}
                      className="text-[8px] text-neutral-600 hover:text-amber-500 underline mt-0.5 cursor-pointer"
                    >
                      再次结缘
                    </button>
                  </div>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
