import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';

const ImageLightbox = ({ images, initialIndex = 0, isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setCurrentIndex(initialIndex);
      setScale(1);
      setPosition({ x: 0, y: 0 });
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleKeyPress = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrevious();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [isOpen, initialIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.5, 3));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.5, 1));
    if (scale <= 1.5) {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!images || images.length === 0) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="lightbox-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleOverlayClick}
        >
          <motion.button
            className="lightbox-close"
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <CloseIcon />
          </motion.button>

          <div className="lightbox-controls">
            <motion.button
              onClick={handleZoomOut}
              disabled={scale <= 1}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ZoomOutIcon />
            </motion.button>
            <span className="zoom-level">{Math.round(scale * 100)}%</span>
            <motion.button
              onClick={handleZoomIn}
              disabled={scale >= 3}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ZoomInIcon />
            </motion.button>
          </div>

          {images.length > 1 && (
            <>
              <motion.button
                className="lightbox-nav lightbox-prev"
                onClick={handlePrevious}
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeftIcon />
              </motion.button>

              <motion.button
                className="lightbox-nav lightbox-next"
                onClick={handleNext}
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRightIcon />
              </motion.button>
            </>
          )}

          <div className="lightbox-content">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={images[currentIndex]}
                alt={`Product ${currentIndex + 1}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 1, 
                  scale: scale,
                  x: position.x,
                  y: position.y
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                drag={scale > 1}
                dragElastic={0.1}
                dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
                onDragEnd={(e, info) => {
                  setPosition({
                    x: position.x + info.offset.x,
                    y: position.y + info.offset.y
                  });
                }}
              />
            </AnimatePresence>
          </div>

          {images.length > 1 && (
            <div className="lightbox-thumbnails">
              {images.map((img, index) => (
                <motion.div
                  key={index}
                  className={`thumbnail ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => {
                    setCurrentIndex(index);
                    setScale(1);
                    setPosition({ x: 0, y: 0 });
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img src={img} alt={`Thumbnail ${index + 1}`} />
                </motion.div>
              ))}
            </div>
          )}

          <div className="lightbox-counter">
            {currentIndex + 1} / {images.length}
          </div>

          <style>{`
            .lightbox-overlay {
              position: fixed;
              inset: 0;
              background: rgba(0, 0, 0, 0.95);
              z-index: 10001;
              display: flex;
              align-items: center;
              justify-content: center;
            }

            .lightbox-close {
              position: absolute;
              top: 20px;
              right: 20px;
              background: rgba(255, 255, 255, 0.2);
              backdrop-filter: blur(10px);
              border: none;
              width: 50px;
              height: 50px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
              z-index: 10;
              color: white;
            }

            .lightbox-close:hover {
              background: rgba(255, 255, 255, 0.3);
            }

            .lightbox-controls {
              position: absolute;
              top: 20px;
              left: 50%;
              transform: translateX(-50%);
              background: rgba(255, 255, 255, 0.2);
              backdrop-filter: blur(10px);
              border-radius: 25px;
              padding: 8px 20px;
              display: flex;
              align-items: center;
              gap: 12px;
              z-index: 10;
            }

            .lightbox-controls button {
              background: none;
              border: none;
              color: white;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 4px;
            }

            .lightbox-controls button:disabled {
              opacity: 0.3;
              cursor: not-allowed;
            }

            .zoom-level {
              color: white;
              font-size: 14px;
              font-weight: 600;
              min-width: 50px;
              text-align: center;
            }

            .lightbox-nav {
              position: absolute;
              top: 50%;
              transform: translateY(-50%);
              background: rgba(255, 255, 255, 0.2);
              backdrop-filter: blur(10px);
              border: none;
              width: 50px;
              height: 80px;
              display: flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
              z-index: 10;
              color: white;
            }

            .lightbox-nav:hover {
              background: rgba(255, 255, 255, 0.3);
            }

            .lightbox-nav svg {
              font-size: 36px;
            }

            .lightbox-prev {
              left: 20px;
              border-radius: 0 8px 8px 0;
            }

            .lightbox-next {
              right: 20px;
              border-radius: 8px 0 0 8px;
            }

            .lightbox-content {
              width: 100%;
              height: 100%;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 100px 150px;
            }

            .lightbox-content img {
              max-width: 100%;
              max-height: 100%;
              object-fit: contain;
              user-select: none;
            }

            .lightbox-thumbnails {
              position: absolute;
              bottom: 20px;
              left: 50%;
              transform: translateX(-50%);
              display: flex;
              gap: 10px;
              padding: 10px 20px;
              background: rgba(255, 255, 255, 0.2);
              backdrop-filter: blur(10px);
              border-radius: 12px;
              max-width: 90%;
              overflow-x: auto;
            }

            .thumbnail {
              width: 60px;
              height: 60px;
              border-radius: 4px;
              overflow: hidden;
              cursor: pointer;
              border: 2px solid transparent;
              transition: border-color 0.2s;
            }

            .thumbnail.active {
              border-color: #ff9900;
            }

            .thumbnail img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }

            .lightbox-counter {
              position: absolute;
              bottom: 100px;
              left: 50%;
              transform: translateX(-50%);
              color: white;
              font-size: 14px;
              font-weight: 600;
              background: rgba(0, 0, 0, 0.5);
              padding: 6px 16px;
              border-radius: 20px;
            }

            @media (max-width: 768px) {
              .lightbox-content {
                padding: 80px 20px;
              }

              .lightbox-nav {
                width: 40px;
                height: 60px;
              }

              .lightbox-nav.lightbox-prev {
                left: 10px;
              }

              .lightbox-nav.lightbox-next {
                right: 10px;
              }

              .lightbox-thumbnails {
                display: none;
              }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImageLightbox;


