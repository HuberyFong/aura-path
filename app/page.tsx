"use client"; // 告訴 Next.js 這是一個有互動功能的頁面

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  // --- 狀態管理 (數據庫的前身) ---
  const [exp, setExp] = useState(0);
  const [level, setLevel] = useState(1);
  const [message, setMessage] = useState("歡迎來到 Aura-Path，我是你的靈魂守護者 Spark。");
  const [completed, setCompleted] = useState<string[]>([]);

  // --- 靈魂金句庫 (你可以隨時修改這裡的文字) ---
  const quotes = [
    "每一小步，都在成就更閃耀的自己。",
    "你的理想，值得你今天的每一分奮鬥。",
    "不要看遠方的路，看腳下的第一步。",
    "分享知識與溫暖，世界會因你而更好。",
    "今天的努力，是明天夢想的燃料。",
    "自律，是通往自由的唯一路徑。"
  ];

  // --- 計算等級邏輯 ---
  useEffect(() => {
    const newLevel = Math.floor(exp / 100) + 1;
    if (newLevel > level) {
      setLevel(newLevel);
      setMessage(`太棒了！你進化到了 Level ${newLevel}！`);
    }
  }, [exp, level]);

  // --- 打卡處理函數 ---
  const handleCheckIn = (habitName: string) => {
    if (completed.includes(habitName)) {
      setMessage("這個目標今天已經達成了，明天再繼續吧！");
      return;
    }

    setCompleted([...completed, habitName]);
    setExp(prev => prev + 40); // 每次打卡加 40 經驗值
    
    // 隨機選一句金句
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setMessage(randomQuote);
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-slate-800">
      {/* 頂部狀態欄 */}
      <div className="max-w-md w-full flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold tracking-tighter text-indigo-600">Aura-Path</h1>
        <div className="text-right">
          <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Level {level}</p>
          <div className="w-24 h-2 bg-slate-200 rounded-full mt-1 overflow-hidden">
            <motion.div 
              className="h-full bg-indigo-500"
              initial={{ width: 0 }}
              animate={{ width: `${exp % 100}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-400 mt-1">EXP: {exp % 100} / 100</p>
        </div>
      </div>

      {/* Spark - 你的守護靈 */}
      <div className="relative mb-8 cursor-pointer" onClick={() => setMessage(quotes[Math.floor(Math.random() * quotes.length)])}>
        {/* 外層發光特效 */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="w-48 h-48 bg-gradient-to-tr from-indigo-500 to-purple-400 rounded-full blur-3xl absolute -inset-1"
        />
        
        {/* Spark 本體 */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-48 h-48 bg-white rounded-full shadow-2xl flex items-center justify-center relative border border-slate-100"
        >
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`w-12 h-12 bg-gradient-to-tr from-indigo-600 to-purple-500 rounded-full shadow-lg shadow-indigo-200 ${completed.length === 3 ? 'ring-4 ring-yellow-400' : ''}`}
          />
        </motion.div>
      </div>

      {/* 靈魂對話框 */}
      <div className="max-w-md w-full mb-12 min-h-[60px] text-center px-4">
        <AnimatePresence mode="wait">
          <motion.p 
            key={message}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-slate-600 text-sm leading-relaxed italic"
          >
            「{message}」
          </motion.p>
        </AnimatePresence>
      </div>

      {/* 核心任務列表 */}
      <div className="max-w-md w-full space-y-4">
        {[
          { name: '閱讀 20 分鐘', type: '智慧', color: 'bg-blue-500' },
          { name: 'GYM / 跑步', type: '力量', color: 'bg-red-500' },
          { name: '寫日記 / 冥想', type: '靈魂', color: 'bg-purple-500' }
        ].map((habit) => (
          <button 
            key={habit.name} 
            onClick={() => handleCheckIn(habit.name)}
            disabled={completed.includes(habit.name)}
            className={`w-full p-5 rounded-2xl shadow-sm border transition-all flex items-center justify-between
              ${completed.includes(habit.name) 
                ? 'bg-slate-50 border-transparent opacity-60' 
                : 'bg-white border-slate-100 hover:shadow-md active:scale-[0.98]'}`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-2 h-2 rounded-full ${completed.includes(habit.name) ? 'bg-green-500' : habit.color}`}></div>
              <span className={`font-semibold ${completed.includes(habit.name) ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                {habit.name}
              </span>
            </div>
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
              {completed.includes(habit.name) ? 'Completed' : habit.type}
            </span>
          </button>
        ))}
      </div>
    </main>
  );
}