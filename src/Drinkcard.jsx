import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import './Drinkcard.css';

export default function DrinkCard({ drink, onHover, onIncrement, onDecrement, count = 0, baseline = 160 }) {
  const caffeine = Number(drink.caffeine || 0);
  const safeBaseline = Number(baseline) || 160;
  const rawPercent = Math.round((caffeine / safeBaseline) * 100);
  const percent = Math.max(0, Math.min(100, rawPercent));

  return (
    <motion.div
      onMouseEnter={() => onHover(caffeine)}
      onMouseLeave={() => onHover(0)}
      onClick={() => onIncrement(drink)}
      className="drink-card"
      whileHover={{ y: -8, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className={`card-border ${drink.color}`}>
        <div className="card-content">
          
          {/* Count Badge */}
          <AnimatePresence>
            {count > 0 && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 180 }}
                className="count-badge"
              >
                <div className="badge-content">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDecrement(drink);
                    }}
                    className="badge-button decrease"
                  >
                    −
                  </button>
                  <span className="count-number">{count}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onIncrement(drink);
                    }}
                    className="badge-button increase"
                  >
                    +
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Drink Info */}
          <div className="drink-info">
            <div className="drink-icon">
              {drink.icon}
            </div>
            <h3 className="drink-name">{drink.name}</h3>
            <p className="caffeine-info">{caffeine} mg caffeine</p>
          </div>

          {/* Caffeine Level Indicator */}
          <div className="strength-indicator">
            <div className="strength-header">
              <span className="strength-label">Strength</span>
              <span className="strength-percent">{percent}%</span>
            </div>
            <div className="strength-bar">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percent}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`strength-fill ${drink.color}`}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}