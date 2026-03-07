import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getCategories } from '../services/categoryService';
import { getProducts } from '../services/productService';
import CategoryCard from '../components/Category/CategoryCard';
import ProductCard from '../components/Product/ProductCard';
import Loading from '../components/Common/Loading';
import ErrorMessage from '../components/Common/ErrorMessage';

const Home = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search');

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, [searchQuery]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [categoriesRes, productsRes] = await Promise.all([
        getCategories(),
        getProducts({ search: searchQuery, limit: 24 }),
      ]);

      setCategories(categoriesRes.data || []);
      setProducts(productsRes.data || []);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError(err.response?.data?.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container-custom py-8">
        <Loading text="Loading products..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-custom py-8">
        <ErrorMessage message={error} onRetry={fetchData} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {!searchQuery && (
        <div className="bg-gradient-to-r from-green-600 to-green-500 text-white py-12 mb-8">
          <div className="container-custom">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Stock up on daily essentials
            </h1>
            <p className="text-lg md:text-xl mb-6 text-green-50">
              Get drinks delivered in just 14 minutes
            </p>
            <button className="bg-white text-blinkit-green px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Shop Now
            </button>
          </div>
        </div>
      )}

      <div className="container-custom pb-12">
        {searchQuery && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Search results for "{searchQuery}"
            </h2>
            <p className="text-gray-600">
              {products.length} product{products.length !== 1 ? 's' : ''} found
            </p>
          </div>
        )}

        {!searchQuery && categories.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Shop by Category
              </h2>
              <Link to="/categories" className="text-blinkit-green font-medium hover:underline">
                see all
              </Link>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
              {categories.slice(0, 8).map((category) => (
                <CategoryCard key={category._id} category={category} />
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {searchQuery ? 'Products' : 'Popular Drinks'}
            </h2>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="w-16 h-16 text-gray-300 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-gray-500 text-lg">No products found</p>
              {searchQuery && (
                <Link to="/" className="mt-4 inline-block text-blinkit-green font-medium hover:underline">
                  Clear search
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>

        {!searchQuery && (
          <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-2">Free Delivery</h3>
              <p className="mb-4 text-cyan-50">On orders above ₹200</p>
              <button className="bg-white text-cyan-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
                Order Now
              </button>
            </div>
            <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-2">Quick Delivery</h3>
              <p className="mb-4 text-yellow-50">Delivered in 14 minutes</p>
              <button className="bg-white text-orange-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
                Learn More
              </button>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-2">Best Prices</h3>
              <p className="mb-4 text-purple-50">Everyday low prices</p>
              <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
                Shop Now
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Home;
