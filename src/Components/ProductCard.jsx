import React from "react";
import { Link } from "react-router-dom";

export const ProductCard = (props) => {
  const { title, img, offer } = props;
  return (
    <div className="product-card-wrapper">
      <div className="product-card-title">
        <h2>{title}</h2>
        </div>
      <div className="product-card-image">
        <img src={img} alt={title} />
        </div>
      <div className="product-card-link">
        <span className="see-more-link">{offer}</span>
      </div>

      <style>{`
        .product-card-wrapper {
          background: white;
          padding: 20px;
          border-radius: 4px;
          width: 100%;
          max-width: 350px;
          min-height: 420px;
          display: flex;
          flex-direction: column;
          transition: box-shadow 0.3s ease;
        }

        .product-card-wrapper:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.12);
        }

        .product-card-title h2 {
          font-size: 21px;
          font-weight: 700;
          color: #0f1111;
          margin-bottom: 12px;
          line-height: 1.25;
        }

        .product-card-image {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f7f8f8;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 12px;
          overflow: hidden;
        }

        .product-card-image img {
          max-width: 100%;
          max-height: 280px;
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .product-card-wrapper:hover .product-card-image img {
          transform: scale(1.03);
        }

        .product-card-link {
          margin-top: auto;
        }

        .see-more-link {
          color: #007185;
          font-size: 14px;
          cursor: pointer;
          transition: color 0.15s ease;
        }

        .see-more-link:hover {
          color: #c7511f;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export const ProductCard2 = (props) => {
  const { title, Detail } = props;
  return (
    <div className="product-grid-wrapper">
      <div className="product-grid-title">
        <h2>{title}</h2>
        </div>
      <div className="product-grid">
        {Detail.map((item) => (
          <div className="product-grid-item" key={item.id}>
            <div className="grid-item-image">
              <img src={item.offerImage} alt={item.offer} />
            </div>
            <p className="grid-item-text">{item.offer}</p>
        </div>
        ))}
        </div>
      <div className="product-grid-link">
        <span className="see-more-link">See all offers</span>
      </div>

      <style>{`
        .product-grid-wrapper {
          background: white;
          padding: 20px;
          border-radius: 4px;
          width: 100%;
          max-width: 350px;
          min-height: 420px;
          display: flex;
          flex-direction: column;
          transition: box-shadow 0.3s ease;
        }

        .product-grid-wrapper:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.12);
        }

        .product-grid-title h2 {
          font-size: 21px;
          font-weight: 700;
          color: #0f1111;
          margin-bottom: 16px;
          line-height: 1.25;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          flex: 1;
        }

        .product-grid-item {
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        .product-grid-item:hover {
          transform: translateY(-4px);
        }

        .grid-item-image {
          background: #f7f8f8;
          border-radius: 8px;
          padding: 8px;
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 8px;
          overflow: hidden;
        }

        .grid-item-image img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }

        .grid-item-text {
          font-size: 13px;
          color: #0f1111;
          line-height: 1.3;
          text-align: center;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .product-grid-link {
          margin-top: 16px;
        }
      `}</style>
    </div>
  );
};
