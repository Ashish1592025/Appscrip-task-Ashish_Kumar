import { Heart } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  isNew?: boolean;
  isOutOfStock?: boolean;
}

const ProductCard = ({ title, description, price, image, isNew, isOutOfStock }: ProductCardProps) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <article className="product-card">
      {/* Product Image */}
      <div className="product-image-wrapper">
        <img
          src={image}
          alt={title}
          className="product-image"
        />
        
        {/* Badges */}
        {isNew && (
          <div className="product-badge">
            NEW PRODUCT
          </div>
        )}
        {isOutOfStock && (
          <div className="product-badge out-of-stock">
            OUT OF STOCK
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className={`product-wishlist ${isLiked ? 'liked' : ''}`}
        >
          <Heart />
        </button>
      </div>

      {/* Product Info */}
      <div className="product-info">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
};

export default ProductCard;
