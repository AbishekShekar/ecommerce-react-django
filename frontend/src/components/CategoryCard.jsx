import { Link } from "react-router-dom";

function CategoryCard({ category }) {

  if (!category) {
    return null;
  }

return (
  <Link to={`/products?category=${category.name}`}>
    <div className="bg-white rounded-xl shadow-md p-5 text-center hover:shadow-xl transition duration-300 cursor-pointer">

      {category.image ? (
        <img
          src={`http://127.0.0.1:8000${category.image}`}
          alt={category.name}
          className="w-24 h-24 mx-auto object-contain"
        />
      ) : (
        <div className="w-24 h-24 mx-auto flex items-center justify-center bg-gray-200 rounded-lg text-4xl">
          📦
        </div>
      )}

      <h3 className="mt-4 text-lg font-semibold">
        {category.name}
      </h3>

    </div>
  </Link>
);
}

export default CategoryCard;