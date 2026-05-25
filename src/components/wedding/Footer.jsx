import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Share2, Copy, Check } from 'lucide-react';

// Decorative themed QR
function DecorativeQR() {
  const pattern = [
    [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1],
    [0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 1, 0, 1, 0],
    [1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0],
    [1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0],
    [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0],
    [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0],
    [1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1],
  ];

  return (
    <div className="relative p-3">
      <div className="grid gap-[2px]" style={{ gridTemplateColumns: 'repeat(19, 1fr)' }}>
        {pattern.map((row, ri) =>
          row.map((cell, ci) => (
            <div key={`${ri}-${ci}`} style={{
              width: 9, height: 9,
              background: cell ? 'linear-gradient(135deg, #D4AF37, #9a7518)' : 'transparent',
              borderRadius: cell ? 1.5 : 0,
              boxShadow: cell ? '0 0 2px rgba(212,175,55,0.25)' : 'none',
            }} />
          ))
        )}
      </div>
      {/* Center monogram */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{ boxShadow: ['0 0 8px rgba(212,175,55,0.2)', '0 0 18px rgba(212,175,55,0.5)', '0 0 8px rgba(212,175,55,0.2)'] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="w-11 h-11 rounded-full flex flex-col items-center justify-center"
          style={{ background: 'rgba(10,10,5,0.97)', border: '1px solid rgba(212,175,55,0.55)' }}
        >
          <span className="text-gold text-sm leading-none">✞</span>
          <span className="text-gold/80 font-serif italic text-[9px] mt-0.5">D{'&'}J</span>
        </motion.div>
      </div>
    </div>
  );
}

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [borderAngle, setBorderAngle] = useState(0);
  const url = window.location.href;

  useEffect(() => {
    const id = setInterval(() => setBorderAngle(a => (a + 1.2) % 360), 16);
    return () => clearInterval(id);
  }, []);

  const conicBg = `conic-gradient(from ${borderAngle}deg, rgba(212,175,55,0.85) 0deg, rgba(183,110,121,0.55) 90deg, rgba(212,175,55,0.15) 180deg, rgba(212,175,55,0.85) 360deg)`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Daniel Raju & Jyothi — Wedding Invitation',
        text: 'You are invited to the wedding of Daniel Raju & Jyothi! 5th June 2026, St. Thomas Cathedral, Chennai.',
        url,
      }).catch(() => { });
    } else {
      handleCopy();
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }).catch(() => { });
  };

  return (
    <footer
      className="relative pt-20 pb-12 flex flex-col items-center px-5 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0d0d0d 0%, #07060000 100%)' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(212,175,55,0.07) 0%, transparent 70%)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="flex flex-col items-center text-center w-full max-w-xs relative z-10"
      >
        {/* Monogram disc */}
        <div className="relative mb-7">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-5 rounded-full border border-dashed border-gold/15"
          />
          <div className="absolute -inset-3 rounded-full border border-gold/20" />
          <div className="w-20 h-20 rounded-full border border-gold/45 flex flex-col items-center justify-center"
            style={{ background: 'radial-gradient(circle, #1e1a00 0%, #0d0d0d 100%)', boxShadow: '0 0 30px rgba(212,175,55,0.18)' }}
          >
            <motion.span animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 3, repeat: Infinity }}
              className="text-gold text-2xl leading-none">✞</motion.span>
            <span className="text-gold/70 font-serif italic text-xs mt-0.5">D {'&'} J</span>
          </div>
        </div>

        {/* Names */}
        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-silk mb-1"
          style={{ textShadow: '0 0 40px rgba(212,175,55,0.2)' }}>
          Daniel Raju {'&'} Jyothi
        </h3>
        <p className="text-gold/40 font-serif italic text-sm mb-5">5th June 2026</p>

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-6" />

        {/* Bible verse */}
        <p className="text-silk/40 font-serif italic text-sm sm:text-base leading-relaxed">
          "Therefore what God has joined together,<br />let no one separate."
        </p>
        <p className="text-gold/40 font-serif text-xs mt-2 mb-8">— Mark 10:9</p>

        <p className="text-silk/20 font-sans text-[9px] uppercase tracking-[0.4em] mb-8">
          Thank you for celebrating with us
        </p>

        {/* ── DECORATIVE QR with animated border ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-6 w-full"
        >
          <div className="relative p-[2px] rounded-2xl mx-auto" style={{ background: conicBg, width: 'fit-content' }}>
            <div className="rounded-2xl overflow-hidden"
              style={{ background: 'linear-gradient(145deg, #181400 0%, #0d0d0d 100%)' }}
            >
              {/* Inner corner ornaments */}
              {[['top-2 left-2', 'from-gold/50 to-transparent', 'from-gold/50 to-transparent'],
              ['top-2 right-2 rotate90', 'from-transparent to-gold/50', 'from-gold/50 to-transparent'],
              ['bottom-2 left-2 rotate270', 'from-gold/50 to-transparent', 'from-transparent to-gold/50'],
              ['bottom-2 right-2 rotate180', 'from-transparent to-gold/50', 'from-transparent to-gold/50'],
              ].map(([pos, hg, vg], i) => (
                <div key={i} className={`absolute ${pos} w-5 h-5 pointer-events-none`}>
                  <div className={`absolute top-0 left-0 w-full h-px bg-gradient-to-r ${hg}`} />
                  <div className={`absolute top-0 left-0 h-full w-px bg-gradient-to-b ${vg}`} />
                </div>
              ))}
              <DecorativeQR />
              <div className="pb-3 text-center">
                <div className="flex items-center justify-center gap-2 mb-0.5">
                  <div className="w-6 h-px bg-gradient-to-r from-transparent to-gold/40" />
                  <span className="text-gold/55 text-[8px] uppercase tracking-[0.4em] font-sans">Daniel Raju {'&'} Jyothi</span>
                  <div className="w-6 h-px bg-gradient-to-l from-transparent to-gold/40" />
                </div>
                <p className="text-silk/18 text-[8px] font-sans tracking-widest">5 · 6 · 2026 · Khammam</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Share & Copy buttons */}
        <div className="flex gap-3 w-full mb-12">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-gold/45 text-gold text-sm font-sans tracking-wide transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, rgba(212,175,55,0.1) 0%, rgba(212,175,55,0.03) 100%)' }}
          >
            <Share2 className="w-4 h-4" />
            Share
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full border text-sm font-sans tracking-wide transition-all duration-300"
            style={{
              borderColor: copied ? 'rgba(212,175,55,0.65)' : 'rgba(212,175,55,0.22)',
              color: copied ? '#D4AF37' : 'rgba(245,245,245,0.42)',
              background: copied ? 'rgba(212,175,55,0.08)' : 'transparent',
            }}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy Link'}
          </motion.button>
        </div>

        <div className="flex items-center gap-1.5 text-silk/15 text-[9px] font-sans">
          <span>Crafted with</span>
          <Heart className="w-3 h-3 text-rose fill-rose opacity-50" />
          <span>{'&'} Faith</span>
        </div>
      </motion.div>
    </footer>
  );
}