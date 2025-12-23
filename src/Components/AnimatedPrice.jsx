import { useEffect, useState } from 'react';
import { useSpring, animated } from 'react-spring';
import { motion } from 'framer-motion';

const AnimatedPrice = ({ value, prefix = '₹', showSavings = false, originalPrice }) => {
  const [displayValue, setDisplayValue] = useState(value);

  const { number } = useSpring({
    from: { number: displayValue },
    number: value,
    delay: 200,
    config: { mass: 1, tension: 280, friction: 60 }
  });

  useEffect(() => {
    setDisplayValue(value);
  }, [value]);

  const savings = originalPrice ? originalPrice - value : 0;
  const savingsPercent = originalPrice ? Math.round((savings / originalPrice) * 100) : 0;

  return (
    <div className="animated-price">
      <motion.div
        className="price-main"
        key={value}
        initial={{ scale: 1.2, color: '#ff9900' }}
        animate={{ scale: 1, color: '#b12704' }}
        transition={{ duration: 0.4 }}
      >
        <span className="price-prefix">{prefix}</span>
        <animated.span className="price-value">
          {number.to(n => Math.floor(n).toLocaleString())}
        </animated.span>
      </motion.div>

      {showSavings && savings > 0 && (
        <motion.div
          className="price-savings"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="savings-label">You Save:</span>
          <span className="savings-amount">{prefix}{savings.toLocaleString()}</span>
          <span className="savings-percent">({savingsPercent}%)</span>
        </motion.div>
      )}

      <style>{`
        .animated-price {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .price-main {
          display: flex;
          align-items: baseline;
          gap: 2px;
        }

        .price-prefix {
          font-size: 0.6em;
          font-weight: 600;
        }

        .price-value {
          font-size: 28px;
          font-weight: 700;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .price-savings {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
        }

        .savings-label {
          color: #565959;
        }

        .savings-amount {
          color: #067d62;
          font-weight: 700;
        }

        .savings-percent {
          color: #067d62;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};

export default AnimatedPrice;


