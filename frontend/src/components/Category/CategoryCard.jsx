import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="flex flex-col items-center text-center group"
    >
      <div className="w-full aspect-square mb-2 rounded-lg overflow-hidden bg-gray-50 group-hover:shadow-lg transition-all duration-200">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/150?text=Category';
          }}
        />
      </div>
      <h3 className="text-sm font-medium text-gray-900 group-hover:text-blinkit-green transition">
        {category.name}
      </h3>
      {category.productCount !== undefined && (
        <p className="text-xs text-gray-500 mt-0.5">
          {category.productCount} items
        </p>
      )}
    </Link>
  );
};

export default CategoryCard;
