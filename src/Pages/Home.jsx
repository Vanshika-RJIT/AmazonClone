import { memo, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import PrimeSlider from "../Components/PrimeSlider";
import MainSection from "../Components/MainSection";
import SEO from "../Components/SEO";
import { fetchProducts, selectProductsLoading, selectProductsError } from "../store/slices/productsSlice";

const Home = memo(() => {
  const dispatch = useDispatch();
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);

  useEffect(() => {
    dispatch(fetchProducts({ limit: 100 }));
  }, [dispatch]);

  return (
    <>
      <SEO
        title="Amazon.in - Shop Online for Everything"
        description="Shop online for electronics, clothing, home goods, and more at Amazon.in. Free delivery on eligible orders."
        keywords="amazon, online shopping, electronics, fashion, home, deals"
      />
      
      <section className="home-section" aria-label="Home page">
        <PrimeSlider />
        
        {error && (
          <div className="error-banner" role="alert">
            <p>Unable to load products. Please try again later.</p>
            <button onClick={() => dispatch(fetchProducts({ limit: 100 }))}>
              Retry
            </button>
          </div>
        )}
        
        <MainSection loading={loading} />
      </section>
      
      <style>{`
        .home-section {
          background: linear-gradient(180deg, #37475a 0%, #eaeded 300px);
          min-height: 100vh;
        }
        
        .error-banner {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          padding: 16px 24px;
          margin: 16px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .error-banner button {
          background: #dc2626;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 4px;
          cursor: pointer;
          font-weight: 600;
        }
        
        .error-banner button:hover {
          background: #b91c1c;
        }
      `}</style>
    </>
  );
});

Home.displayName = 'Home';

export default Home;
