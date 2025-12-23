import Slider from "react-slick";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useRef } from "react";

const PrimeSlider = () => {
  const sliderRef = useRef(null);

  const settings = {
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    fade: true,
    arrows: false,
    dots: false,
  };

  const banners = [
    {
      id: 1,
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      title: "New Year Sale",
      subtitle: "Up to 70% off on Electronics",
      cta: "Shop Now",
    },
    {
      id: 2,
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      title: "Fashion Deals",
      subtitle: "Trending styles at best prices",
      cta: "Explore",
    },
    {
      id: 3,
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      title: "Tech Gadgets",
      subtitle: "Latest smartphones & laptops",
      cta: "View Deals",
    },
    {
      id: 4,
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      title: "Home & Kitchen",
      subtitle: "Refresh your space",
      cta: "Shop Collection",
    },
    {
      id: 5,
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      title: "Daily Essentials",
      subtitle: "Grocery & household items",
      cta: "Order Now",
    },
  ];

  const goToPrev = () => sliderRef.current?.slickPrev();
  const goToNext = () => sliderRef.current?.slickNext();

  return (
    <div className="hero-slider-wrapper">
      <Slider ref={sliderRef} {...settings}>
        {banners.map((banner) => (
          <div key={banner.id}>
            <div 
              className="hero-slide"
              style={{ background: banner.gradient }}
            >
              <div className="hero-content">
                <h1 className="hero-title">{banner.title}</h1>
                <p className="hero-subtitle">{banner.subtitle}</p>
                <button className="hero-cta">{banner.cta}</button>
      </div>
              <div className="hero-decoration">
                <div className="decoration-circle circle-1"></div>
                <div className="decoration-circle circle-2"></div>
                <div className="decoration-circle circle-3"></div>
      </div>
      </div>
      </div>
        ))}
    </Slider>

      {/* Navigation Arrows */}
      <button className="slider-arrow slider-prev" onClick={goToPrev}>
        <ChevronLeftIcon />
      </button>
      <button className="slider-arrow slider-next" onClick={goToNext}>
        <ChevronRightIcon />
      </button>

      {/* Gradient Fade */}
      <div className="hero-fade"></div>

      <style>{`
        .hero-slider-wrapper {
          position: relative;
          margin-top: 0;
          overflow: hidden;
        }

        .hero-slide {
          height: 400px;
          display: flex !important;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: white;
          padding: 0 20px;
          animation: slideUp 0.6s ease;
        }

        .hero-title {
          font-size: 56px;
          font-weight: 800;
          margin-bottom: 16px;
          text-shadow: 2px 4px 8px rgba(0,0,0,0.3);
          letter-spacing: -1px;
        }

        .hero-subtitle {
          font-size: 22px;
          margin-bottom: 28px;
          opacity: 0.95;
          font-weight: 400;
          text-shadow: 1px 2px 4px rgba(0,0,0,0.2);
        }

        .hero-cta {
          background: white;
          color: #333;
          border: none;
          padding: 14px 40px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 30px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        .hero-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.3);
        }

        .hero-decoration {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .decoration-circle {
          position: absolute;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
        }

        .circle-1 {
          width: 400px;
          height: 400px;
          top: -100px;
          right: -100px;
          animation: float 8s ease-in-out infinite;
        }

        .circle-2 {
          width: 300px;
          height: 300px;
          bottom: -50px;
          left: -50px;
          animation: float 6s ease-in-out infinite reverse;
        }

        .circle-3 {
          width: 200px;
          height: 200px;
          top: 50%;
          left: 60%;
          animation: float 10s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .slider-arrow {
          position: absolute;
          top: 35%;
          transform: translateY(-50%);
          background: rgba(255,255,255,0.9);
          border: none;
          width: 48px;
          height: 80px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .slider-arrow:hover {
          background: white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .slider-arrow svg {
          font-size: 40px;
          color: #333;
        }

        .slider-prev {
          left: 0;
          border-radius: 0 4px 4px 0;
        }

        .slider-next {
          right: 0;
          border-radius: 4px 0 0 4px;
        }

        .hero-fade {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 200px;
          background: linear-gradient(to bottom, transparent 0%, #e3e6e6 100%);
          pointer-events: none;
          z-index: 5;
        }

        @media (max-width: 768px) {
          .hero-slide {
            height: 300px;
          }

          .hero-title {
            font-size: 32px;
          }

          .hero-subtitle {
            font-size: 16px;
          }

          .hero-cta {
            padding: 12px 28px;
            font-size: 14px;
          }

          .slider-arrow {
            width: 36px;
            height: 60px;
          }

          .slider-arrow svg {
            font-size: 28px;
          }
        }
      `}</style>
  </div>
  );
};

export default PrimeSlider;
