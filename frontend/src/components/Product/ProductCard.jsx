import { Link } from 'react-router-dom';
import useCartStore from '../../store/useCartStore';

const ProductCard = ({ product }) => {
  const { addItem, items, updateQuantity } = useCartStore();
  
  const cartItem = items.find((item) => item.product._id === product._id);
  const quantity = cartItem?.quantity || 0;

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(product, 1);
  };

  const handleIncrement = (e) => {
    e.preventDefault();
    updateQuantity(product._id, quantity + 1);
  };

  const handleDecrement = (e) => {
    e.preventDefault();
    updateQuantity(product._id, quantity - 1);
  };

  return (
    <Link to={`/product/${product._id}`} className="block group">
      <div className="card hover:shadow-lg transition-all duration-200 h-full">
        {product.discount > 0 && (
          <div className="absolute top-2 left-2 z-10">
            <span className="badge badge-success font-semibold">
              {product.discount}% OFF
            </span>
          </div>
        )}

        <div className="relative mb-3 overflow-hidden rounded-lg bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-40 object-contain group-hover:scale-105 transition-transform duration-200"
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/200?text=No+Image';
            }}
          />
        </div>

        <div className="text-xs text-gray-500 mb-2">
          <svg className="inline w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"/>
          </svg>
          14 mins
        </div>

        <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>

        <p className="text-xs text-gray-500 mb-2">
          {product.size} {product.unit}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900">₹{product.price}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-gray-400 line-through">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
          </div>

          <div onClick={(e) => e.preventDefault()}>
            {quantity === 0 ? (
              <button
                onClick={handleAdd}
                className="btn btn-outline text-sm px-4 py-1.5 font-semibold"
              >
                ADD
              </button>
            ) : (
              <div className="flex items-center gap-2 border-2 border-blinkit-green rounded-lg">
                <button
                  onClick={handleDecrement}
                  className="px-2 py-1 text-blinkit-green font-bold hover:bg-green-50"
                >
                  −
                </button>
                <span className="px-2 font-semibold text-blinkit-green">{quantity}</span>
                <button
                  onClick={handleIncrement}
                  className="px-2 py-1 text-blinkit-green font-bold hover:bg-green-50"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>

        {!product.isAvailable && (
          <div className="mt-2">
            <span className="badge badge-error text-xs">Out of Stock</span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
