import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/productService';
import useCartStore from '../store/useCartStore';
import Loading from '../components/Common/Loading';
import ErrorMessage from '../components/Common/ErrorMessage';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addItem, items, updateQuantity } = useCartStore();
  const cartItem = items.find((item) => item.product._id === id);
  const quantity = cartItem?.quantity || 0;

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getProductById(id);
      setProduct(response.data);
    } catch (err) {
      console.error('Error fetching product:', err);
      setError(err.response?.data?.message || 'Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    addItem(product, 1);
  };

  const handleIncrement = () => {
    updateQuantity(product._id, quantity + 1);
  };

  const handleDecrement = () => {
    updateQuantity(product._id, quantity - 1);
  };

  const handleBuyNow = () => {
    if (quantity === 0) {
      addItem(product, 1);
    }
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="container-custom py-8">
        <Loading text="Loading product details..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container-custom py-8">
        <ErrorMessage message={error || 'Product not found'} onRetry={fetchProduct} />
        <div className="mt-4 text-center">
          <Link to="/" className="text-blinkit-green font-medium hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        <nav className="text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-blinkit-green">Home</Link>
          <span className="mx-2">/</span>
          {product.category && (
            <>
              <Link
                to={`/category/${product.category.slug}`}
                className="hover:text-blinkit-green"
              >
                {product.category.name}
              </Link>
              <span className="mx-2">/</span>
            </>
          )}
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-center justify-center bg-gray-50 rounded-lg p-8">
              <img
                src={product.image}
                alt={product.name}
                className="max-w-full max-h-96 object-contain"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400?text=No+Image';
                }}
              />
            </div>

            <div>
              {product.brand && (
                <p className="text-sm text-gray-500 mb-2">{product.brand}</p>
              )}

              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {product.name}
              </h1>

              <p className="text-lg text-gray-600 mb-4">
                {product.size} {product.unit}
              </p>

              {product.rating > 0 && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">★</span>
                    <span className="font-semibold">{product.rating.toFixed(1)}</span>
                  </div>
                  {product.reviewCount > 0 && (
                    <span className="text-sm text-gray-500">
                      ({product.reviewCount} reviews)
                    </span>
                  )}
                </div>
              )}

              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl font-bold text-gray-900">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <>
                      <span className="text-xl text-gray-400 line-through">
                        ₹{product.originalPrice}
                      </span>
                      <span className="badge badge-success">
                        {product.discount}% OFF
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm text-gray-500">Inclusive of all taxes</p>
              </div>

              <div className="mb-6">
                {product.isAvailable && product.stock > 0 ? (
                  <p className="text-green-600 font-medium">
                    ✓ In Stock ({product.stock} available)
                  </p>
                ) : (
                  <p className="text-red-600 font-medium">✗ Out of Stock</p>
                )}
              </div>

              {product.isAvailable && product.stock > 0 && (
                <div className="flex gap-4 mb-6">
                  {quantity === 0 ? (
                    <button onClick={handleAdd} className="btn btn-outline px-8">
                      Add to Cart
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 border-2 border-blinkit-green rounded-lg px-4">
                      <button
                        onClick={handleDecrement}
                        className="text-2xl text-blinkit-green font-bold py-2"
                      >
                        −
                      </button>
                      <span className="px-4 text-xl font-semibold text-blinkit-green">
                        {quantity}
                      </span>
                      <button
                        onClick={handleIncrement}
                        className="text-2xl text-blinkit-green font-bold py-2"
                      >
                        +
                      </button>
                    </div>
                  )}
                  <button onClick={handleBuyNow} className="btn btn-primary px-8">
                    Buy Now
                  </button>
                </div>
              )}

              <div className="border-t pt-6">
                <h2 className="text-xl font-semibold mb-3">Product Description</h2>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              {product.tags && product.tags.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold mb-2">Tags:</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="badge bg-gray-200 text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
