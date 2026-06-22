import { Link } from "react-router-dom";
function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold truncate">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500">
          Stock: {product.stock}
        </p>

        <p className="text-blue-600 text-xl font-bold mt-2">
          ₹{product.price}
        </p>

        <Link
    to={`/products/${product.id}`}
    className="block mt-4 w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700"
>
    View Details
</Link>
      </div>
    </div>
  );
}

export default ProductCard;