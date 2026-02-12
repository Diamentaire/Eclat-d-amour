import React, { useState } from 'react';
import { Heart, Trophy, Share2, RotateCcw, CheckCircle, XCircle, Sparkles, Bomb, Star } from 'lucide-react';import confetti from 'canvas-confetti';

const challenges = [
  { id: 1, text: "Déclaration d'amour avec une voix de robot.", bear: "🧸🤖", reward: 10 },
  { id: 2, text: "Danse ridicule sans rire pendant 30s.", bear: "🧸💃", reward: 15 },
  { id: 3, text: "Imite le cri d'un animal étrange.", bear: "🧸🦁", reward: 5 },
  { id: 4, text: "Concours de regard (le 1er qui rit perd).", bear: "🧸👀", reward: 20 },
  { id: 5, text: "Raconte un secret honteux d'enfance.", bear: "🧸🙈", reward: 25 },
  { id: 6, text: "Fais-moi un massage avec les coudes.", bear: "🧸💆‍♂️", reward: 15 },
  { id: 7, text: "Invente un poème avec le mot 'Chaussette'.", bear: "🧸🧦", reward: 10 },
  { id: 8, text: "Fais le tour de la pièce en canard.", bear: "🧸🦆", reward: 10 },
  { id: 9, text: "Cite 3 qualités que j'ai et que Batman n'a pas.", bear: "🧸🦇", reward: 5 },
  { id: 10, text: "Fais-moi rire en moins de 20 secondes.", bear: "🧸😂", reward: 15 },
  { id: 11, text: "Apporte-moi un verre d'eau comme un serveur de luxe.", bear: "🧸🤵", reward: 10 },
  { id: 12, text: "Fais une grimace et tiens-la 10 secondes.", bear: "🧸🤪", reward: 5 },
  { id: 13, text: "Chante le refrain de ta chanson préférée à tue-tête.", bear: "🧸🎤", reward: 15 },
  { id: 14, text: "Donne-moi 5 bisous sur le visage.", bear: "🧸💋", reward: 20 },
  { id: 15, text: "Porte-moi pendant 5 secondes.", bear: "🧸🏋️", reward: 30 },
];

const punishments = [
  "Fais 10 pompes en disant 'Je t'aime' !",
  "Laisse l'autre te coiffer n'importe comment.",
  "Fais le ménage pendant 15 minutes demain.",
  "Envoie 'Les pingouins me surveillent' à un ami.",
  "Mange une tranche de citron ou un truc piquant.",
  "Sois le serviteur de l'autre pendant 30 min.",
];

const UltraLoveApp = () => {
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const [punishment, setPunishment] = useState(null);
  const [score, setScore] = useState(0);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  const launchVictoryConfetti = () => {
    const end = Date.now() + 3 * 1000;
    const colors = ['#ff69b4', '#ff1493', '#ffffff'];
    (function frame() {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors });
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    }());
  };

  const triggerChallenge = () => {
    if (score >= 100) { setIsGameOver(true); return; }
    setLoading(true);
    setPunishment(null);
    setTimeout(() => {
      setCurrentChallenge(challenges[Math.floor(Math.random() * challenges.length)]);
      setLoading(false);
    }, 600);
  };

  const completeChallenge = () => {
    const newScore = score + currentChallenge.reward;
    setScore(newScore);
    setCount(count + 1);
    setCurrentChallenge(null);
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    if (newScore >= 100) {
      setTimeout(() => { setIsGameOver(true); launchVictoryConfetti(); }, 800);
    }
  };

  const handleShare = () => {
    const text = `🏆 Record d'Amour ! On a atteint ${score} points sur l'app L'Éclat d'Amour ! ❤️`;
    if (navigator.share) {
      navigator.share({ title: 'Love Challenge', text });
    } else {
      navigator.clipboard.writeText(text);
      alert("Score copié !");
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0c29] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Glow Effects Arrière-plan */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-pink-600/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10 w-full max-w-sm">
        {/* Barre de Score Supérieure */}
        <div className="flex justify-between items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-6 py-3 mb-6 shadow-2xl">
          <div className="flex items-center gap-2 text-white">
            <Trophy size={18} className="text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
            <span className="text-xs font-black tracking-[0.2em]">SCORE : {score}</span>
          </div>
          <button onClick={handleShare} className="text-white/80 hover:text-white transition-colors">
            <Share2 size={18} />
          </button>
        </div>

        {/* Carte Principale (Design de l'image) */}
        <div className="bg-white/95 backdrop-blur-2xl rounded-[3.5rem] p-8 shadow-[0_25px_60px_rgba(0,0,0,0.5)] border-[6px] border-white text-center">
          <div className="relative inline-block mb-2">
            <Heart size={44} className="text-rose-500 animate-pulse" fill="currentColor" />
            <Sparkles size={16} className="absolute -top-1 -right-2 text-yellow-400" />
          </div>
          
          <h1 className="text-4xl font-serif font-black text-rose-500 italic leading-tight mb-1">
            L'Éclat d'Amour
          </h1>
          <p className="text-gray-400 text-[10px] uppercase tracking-[0.3em] font-bold mb-8">
            Prêts pour une nuit inoubliable ?
          </p>

          <div className="min-h-[260px] flex flex-col items-center justify-center">
            {isGameOver ? (
              <div className="animate-in zoom-in duration-500">
                <div className="text-7xl mb-4">👑</div>
                <h2 className="text-2xl font-black text-gray-800 uppercase mb-4">Couple de Légende</h2>
                <button onClick={() => window.location.reload()} className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 mx-auto shadow-lg shadow-rose-200 uppercase text-xs">
                   <RotateCcw size={16} /> Recommencer
                </button>
              </div>
            ) : loading ? (
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin"></div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Préparation du défi...</p>
              </div>
            ) : punishment ? (
              <div className="animate-in fade-in duration-300">
                <Bomb size={48} className="text-red-500 mx-auto mb-4" />
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl text-left mb-6">
                  <h3 className="text-red-600 font-black text-xs uppercase mb-1 tracking-tighter">PUNITION !</h3>
                  <p className="text-gray-700 italic font-medium">"{punishment}"</p>
                </div>
                <button onClick={triggerChallenge} className="text-xs font-black text-gray-300 hover:text-rose-500 underline uppercase transition-colors">Défi Suivant</button>
              </div>
            ) : currentChallenge ? (
              <div className="animate-in slide-in-from-right-8 w-full">
                <span className="text-7xl mb-4 block drop-shadow-xl">{currentChallenge.bear}</span>
                <div className="bg-rose-50 text-rose-500 text-[10px] font-black px-4 py-1.5 rounded-full border border-rose-100 mb-4 inline-block tracking-widest uppercase">
                  Défi Actuel
                </div>
                <p className="text-xl font-bold text-gray-800 leading-snug mb-8 px-2">"{currentChallenge.text}"</p>
                
                <div className="space-y-3">
                  <button onClick={completeChallenge} className="w-full bg-gradient-to-r from-teal-400 to-emerald-500 text-white py-4 rounded-2xl font-black shadow-[0_10px_20px_rgba(45,212,191,0.3)] flex items-center justify-center gap-2 hover:translate-y-[-2px] transition-all uppercase text-[10px] tracking-[0.2em]">
                    <CheckCircle size={18} /> J'ai réussi !
                  </button>
                  <button onClick={() => {
                      setPunishment(punishments[Math.floor(Math.random() * punishments.length)]);
                      setCurrentChallenge(null);
                  }} className="w-full bg-gradient-to-r from-rose-400 to-pink-600 text-white py-4 rounded-2xl font-black shadow-[0_10px_20px_rgba(244,63,94,0.3)] flex items-center justify-center gap-2 hover:translate-y-[-2px] transition-all uppercase text-[10px] tracking-[0.2em]">
                    <XCircle size={18} /> C'est trop dur
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in duration-1000">
                <div className="w-24 h-24 bg-gradient-to-tr from-rose-100 to-rose-50 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <Heart size={48} className="text-rose-200" />
                </div>
                <button onClick={triggerChallenge} className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-10 py-5 rounded-full font-black text-sm shadow-xl shadow-rose-200/50 hover:scale-105 transition-transform uppercase tracking-[0.2em]">
                  Lancer le défi
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-col items-center gap-2 opacity-30">
          <div className="flex gap-4">
             <Heart size={14} className="text-white" />
             <Star size={14} className="text-white" />
             <Trophy size={14} className="text-white" />
          </div>
          <p className="text-white text-[9px] tracking-[0.6em] uppercase font-bold">Luxe & Romance 2026</p>
        </div>
      </div>
    </div>
  );
};

export default UltraLoveApp;