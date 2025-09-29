import React, { useState, useEffect } from 'react';
import { Droplet, Plus, Minus, Target, TrendingUp, RefreshCw, Settings } from 'lucide-react';

const WaterTracker = () => {
  const [currentAmount, setCurrentAmount] = useState(0);
  const [dailyGoal, setDailyGoal] = useState(2000);
  const [customAmount, setCustomAmount] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [history, setHistory] = useState([]);
  const [animateWave, setAnimateWave] = useState(false);

  const presetAmounts = [200, 250, 500, 1000];
  const percentage = Math.min((currentAmount / dailyGoal) * 100, 100);

  useEffect(() => {
    // Инициализация с текущей датой
    const today = new Date().toLocaleDateString();
    setHistory([{ date: today, amount: currentAmount }]);
  }, []);

  useEffect(() => {
    // Обновление истории при изменении количества
    const today = new Date().toLocaleDateString();
    setHistory(prev => {
      const updated = [...prev];
      const todayIndex = updated.findIndex(h => h.date === today);
      if (todayIndex >= 0) {
        updated[todayIndex].amount = currentAmount;
      } else {
        updated.push({ date: today, amount: currentAmount });
      }
      return updated.slice(-7); // Хранить только последние 7 дней
    });
  }, [currentAmount]);

  const addWater = (amount) => {
    setCurrentAmount(prev => prev + amount);
    triggerAnimation();
  };

  const removeWater = (amount) => {
    setCurrentAmount(prev => Math.max(0, prev - amount));
  };

  const handleCustomAdd = () => {
    const amount = parseInt(customAmount);
    if (amount > 0) {
      addWater(amount);
      setCustomAmount('');
    }
  };

  const resetDay = () => {
    setCurrentAmount(0);
    triggerAnimation();
  };

  const triggerAnimation = () => {
    setAnimateWave(true);
    setTimeout(() => setAnimateWave(false), 600);
  };

  const getMotivationalMessage = () => {
    if (percentage === 0) return "Начните свой день с стакана воды! 💧";
    if (percentage < 25) return "Отличное начало! Продолжайте! 🌊";
    if (percentage < 50) return "Вы на правильном пути! 💪";
    if (percentage < 75) return "Уже больше половины! Так держать! 🎯";
    if (percentage < 100) return "Почти у цели! Ещё немного! 🚀";
    return "Цель достигнута! Вы молодец! 🎉";
  };

  const getColorClass = () => {
    if (percentage < 30) return 'from-blue-400 to-cyan-500';
    if (percentage < 60) return 'from-cyan-400 to-teal-500';
    if (percentage < 90) return 'from-teal-400 to-green-500';
    return 'from-green-400 to-emerald-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Заголовок */}
        <div className="text-center mb-8 pt-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
            Трекер Воды
          </h1>
          <p className="text-gray-600">Следите за потреблением воды каждый день</p>
        </div>

        {/* Основная карточка с прогрессом */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 relative overflow-hidden">
          {/* Анимированный фон */}
          <div className={`absolute inset-0 opacity-10 bg-gradient-to-br ${getColorClass()} ${animateWave ? 'animate-pulse' : ''}`}></div>
          
          {/* Круговой прогресс */}
          <div className="relative flex justify-center mb-6">
            <div className="relative w-48 h-48">
              <svg className="transform -rotate-90 w-48 h-48">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 88}`}
                  strokeDashoffset={`${2 * Math.PI * 88 * (1 - percentage / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-500 ease-out"
                />
                <defs>
                  <linearGradient id="gradient">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Droplet className="w-8 h-8 text-blue-500 mb-2" fill="currentColor" />
                <div className="text-3xl font-bold text-gray-800">{currentAmount} мл</div>
                <div className="text-sm text-gray-500">из {dailyGoal} мл</div>
                <div className="text-lg font-semibold text-blue-600 mt-1">{Math.round(percentage)}%</div>
              </div>
            </div>
          </div>

          {/* Мотивационное сообщение */}
          <div className="text-center mb-4">
            <p className="text-gray-700 font-medium">{getMotivationalMessage()}</p>
          </div>

          {/* Индикатор прогресса */}
          <div className="bg-gray-200 rounded-full h-3 mb-6 overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r ${getColorClass()} transition-all duration-500 ease-out rounded-full`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          {/* Быстрые кнопки добавления */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            {presetAmounts.map(amount => (
              <button
                key={amount}
                onClick={() => addWater(amount)}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                +{amount}мл
              </button>
            ))}
          </div>

          {/* Пользовательский ввод */}
          <div className="flex gap-2 mb-4">
            <input
              type="number"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Введите количество мл"
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:outline-none transition-colors"
            />
            <button
              onClick={handleCustomAdd}
              disabled={!customAmount || parseInt(customAmount) <= 0}
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Добавить
            </button>
          </div>

          {/* Кнопки управления */}
          <div className="flex gap-2">
            <button
              onClick={() => removeWater(100)}
              disabled={currentAmount === 0}
              className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Minus className="w-5 h-5" />
              Убрать 100мл
            </button>
            <button
              onClick={resetDay}
              className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 text-white py-3 rounded-xl hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Сбросить день
            </button>
          </div>
        </div>

        {/* Настройки */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="w-full flex items-center justify-between mb-4"
          >
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-gray-600" />
              <span className="font-semibold text-gray-800">Настройки</span>
            </div>
            <span className="text-gray-400">{showSettings ? '▼' : '▶'}</span>
          </button>
          
          {showSettings && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Target className="w-4 h-4 inline mr-1" />
                  Дневная цель (мл)
                </label>
                <input
                  type="number"
                  value={dailyGoal}
                  onChange={(e) => setDailyGoal(Math.max(500, parseInt(e.target.value) || 0))}
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:outline-none"
                  min="500"
                  step="100"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setDailyGoal(1500)}
                  className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  1500 мл
                </button>
                <button
                  onClick={() => setDailyGoal(2000)}
                  className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  2000 мл
                </button>
                <button
                  onClick={() => setDailyGoal(2500)}
                  className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  2500 мл
                </button>
              </div>
            </div>
          )}
        </div>

        {/* История */}
        <div className="bg-white rounded-3xl shadow-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-gray-600" />
            <span className="font-semibold text-gray-800">История (последние 7 дней)</span>
          </div>
          <div className="space-y-2">
            {history.map((day, index) => (
              <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                <span className="text-gray-600">{day.date}</span>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-800">{day.amount} мл</span>
                  <span className={`text-sm ${day.amount >= dailyGoal ? 'text-green-500' : 'text-gray-400'}`}>
                    {day.amount >= dailyGoal ? '✓' : `${Math.round((day.amount / dailyGoal) * 100)}%`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterTracker;