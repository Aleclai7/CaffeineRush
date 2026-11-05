import React, { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DrinkCard from "./Drinkcard";
import './App.css';

const drinks = [
  { name: "Espresso", caffeine: 64, icon: "☕", color: "espresso" },
  { name: "Latte", caffeine: 80, icon: "🥛", color: "latte" },
  { name: "Black Tea", caffeine: 47, icon: "🍵", color: "black-tea" },
  { name: "Matcha Latte", caffeine: 20, icon: "🌿", color: "matcha" },
  { name: "Coca-Cola", caffeine: 34, icon: "🥤", color: "cola" },
  { name: "Red Bull", caffeine: 80, icon: "🪽", color: "redbull" },
  { name: "Monster Energy", caffeine: 160, icon: "👹", color: "monster" },
];

const MAX_DISPLAY_SAFE = 500;
const MAX_CARD_BASELINE = 160;

export default function App() {
  const [selected, setSelected] = useState({});
  const [hoverCaffeine, setHoverCaffeine] = useState(0);

  const handleHover = useCallback((amt = 0) => setHoverCaffeine(Number(amt) || 0), []);

  const increment = useCallback((drink) => {
    setSelected((prev) => ({ ...prev, [drink.name]: (prev[drink.name] || 0) + 1 }));
  }, []);

  const decrement = useCallback((drink) => {
    setSelected((prev) => {
      if (!prev[drink.name]) return prev;
      const next = { ...prev, [drink.name]: prev[drink.name] - 1 };
      if (next[drink.name] <= 0) delete next[drink.name];
      return next;
    });
  }, []);

  const removeItem = useCallback((name) => {
    setSelected((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    setSelected({});
    setHoverCaffeine(0);
  }, []);

  const totalCaffeine = useMemo(() => {
    return Object.entries(selected).reduce((sum, [name, count]) => {
      const d = drinks.find((x) => x.name === name);
      return sum + (d ? d.caffeine * Number(count) : 0);
    }, 0);
  }, [selected]);

  const combinedCaffeine = totalCaffeine + hoverCaffeine;

  const status = useMemo(() => {
    if (combinedCaffeine < 200) return { 
      text: "Perfectly Chill", 
      emoji: "😌", 
      className: "status-chill"
    };
    if (combinedCaffeine < 400) return { 
      text: "Getting Energized", 
      emoji: "⚡", 
      className: "status-energized"
    };
    return { 
      text: "Maximum Buzz!", 
      emoji: "🚀", 
      className: "status-buzz"
    };
  }, [combinedCaffeine]);

  const heartDuration = Math.max(0.35, 1.6 - combinedCaffeine / 250);
  const bpm = Math.round(60 / heartDuration);

  const progressPercent = Math.min(100, Math.round((combinedCaffeine / MAX_DISPLAY_SAFE) * 100));
  const progressClass = 
    combinedCaffeine < 200 ? "progress-low" : 
    combinedCaffeine < 400 ? "progress-medium" : 
    "progress-high";

  const selectedList = Object.entries(selected).map(([name, count]) => {
    const d = drinks.find((x) => x.name === name);
    return {
      name,
      count,
      perItem: d ? d.caffeine : 0,
      total: d ? d.caffeine * count : 0,
      icon: d ? d.icon : "•",
      color: d ? d.color : "default",
    };
  });

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            Caffeine Tracker ☕
          </h1>
          <p className="app-subtitle">Monitor your daily caffeine intake with style</p>
        </div>
      </header>

      <div className="main-container">
        <div className="content-wrapper">
          
          {/* Drinks Grid */}
          <div className="drinks-section">
            <div className="section-header">
              <h2 className="section-title">Choose Your Drinks</h2>
              <p className="section-subtitle">Click on any drink to add it to your daily intake</p>
            </div>
            
            <div className="drinks-grid">
              {drinks.map((drink) => (
                <DrinkCard
                  key={drink.name}
                  drink={drink}
                  count={selected[drink.name] || 0}
                  onHover={handleHover}
                  onIncrement={() => increment(drink)}
                  onDecrement={() => decrement(drink)}
                  baseline={MAX_CARD_BASELINE}
                />
              ))}
            </div>
          </div>

          {/* Summary Panel */}
          <div className="summary-panel">
            <div className="summary-card">
              
              {/* Header */}
              <div className="summary-header">
                <div className="summary-header-text">
                  <h2 className="summary-title">Daily Summary</h2>
                  <p className="summary-subtitle">Live caffeine tracking</p>
                </div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: heartDuration }}
                  className="heart-animation"
                >
                  ❤️
                </motion.div>
              </div>

              {/* Main Stats */}
              <div className="summary-content">
                <div className="main-stats">
                  <div className="caffeine-amount">
                    {combinedCaffeine}
                    <span className="caffeine-unit">mg</span>
                  </div>
                  
                  <div className={`status-badge ${status.className}`}>
                    <span className="status-emoji">{status.emoji}</span>
                    <span className="status-text">{status.text}</span>
                  </div>
                  
                  <div className="preview-text">
                    {totalCaffeine} selected + {hoverCaffeine} preview
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="progress-section">
                  <div className="progress-header">
                    <span className="progress-label">Daily Progress</span>
                    <span className="progress-percent">{progressPercent}%</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.5 }}
                      className={`progress-fill ${progressClass}`}
                    />
                  </div>
                  <div className="progress-labels">
                    <span>0mg</span>
                    <span>{MAX_DISPLAY_SAFE}mg (daily limit)</span>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-number">{bpm}</div>
                    <div className="stat-label">Est. BPM</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">{Object.keys(selected).length}</div>
                    <div className="stat-label">Drinks</div>
                  </div>
                </div>

                {/* Reset Button */}
                <button
                  onClick={resetAll}
                  disabled={Object.keys(selected).length === 0 && hoverCaffeine === 0}
                  className="reset-button"
                >
                  Reset All
                </button>
              </div>

              {/* Selected Items */}
              <div className="selected-section">
                <div className="selected-content">
                  <h3 className="selected-title">Selected Items</h3>
                  <div className="selected-list">
                    <AnimatePresence>
                      {selectedList.length === 0 ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="empty-state"
                        >
                          <div className="empty-icon">☕</div>
                          <p className="empty-text">No drinks selected yet</p>
                          <p className="empty-subtext">Click on a drink card to add it</p>
                        </motion.div>
                      ) : (
                        selectedList.map((item) => (
                          <motion.div
                            key={item.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="selected-item"
                          >
                            <div className="item-info">
                              <div className={`item-icon ${item.color}`}>
                                {item.icon}
                              </div>
                              <div className="item-details">
                                <div className="item-name">{item.name}</div>
                                <div className="item-calculation">
                                  {item.perItem}mg × {item.count} = {item.total}mg
                                </div>
                              </div>
                            </div>
                            
                            <button
                              onClick={() => removeItem(item.name)}
                              className="remove-button"
                              title="Remove all"
                            >
                              ✕
                            </button>
                          </motion.div>
                        ))
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}