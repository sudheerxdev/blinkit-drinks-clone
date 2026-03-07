import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductsByCategory } from '../services/productService';
import { getCategoryBySlug } from '../services/categoryService';
import ProductCard from '../components/Product/ProductCard';
import Loading from '../components/Common/Loading';
import ErrorMessage from '../components/Common/ErrorMessage';

const CategoryPage = () => {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchData();
  }, [slug, page]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [categoryRes, productsRes] = await Promise.all([
        getCategoryBySlug(slug),
        getProductsByCategory(slug, { page, limit: 24 }),
      ]);

      setCategory(categoryRes.data);
      setProducts(productsRes.data || []);
      setTotalPages(productsRes.pages || 1);
    } catch (err) {
      console.error('Error fetching category data:', err);
      setError(err.response?.data?.message || 'Failed to load category');
    } finally {
      setLoading(false);
    }
  };

  if (loading && page === 1) {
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
      {category && (
        <div className="bg-white border-b border-gray-200">
          <div className="container-custom py-6">
            <nav className="text-sm text-gray-600 mb-4">
              <Link to="/" className="hover:text-blinkit-green">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{category.name}</span>
            </nav>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-gray-600">{category.description}</p>
            )}
            {category.productCount !== undefined && (
              <p className="text-sm text-gray-500 mt-2">
                {category.productCount} products available
              </p>
            )}
          </div>
        </div>
      )}

      <div className="container-custom py-8">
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
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
            <p className="text-gray-500 text-lg mb-4">No products found in this category</p>
            <Link to="/" className="text-blinkit-green font-medium hover:underline">
              ← Back to Home
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn btn-secondary disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-gray-700">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="btn btn-secondary disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
