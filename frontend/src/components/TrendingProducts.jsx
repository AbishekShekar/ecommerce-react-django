import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "./ProductCard";

function TrendingProducts() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("products/")
      .then((response) => {
        setProducts(response.data.slice(4, 8));
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <h2 className="text-3xl font-bold mb-10">
        Trending Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </section>
  );
}

export default TrendingProducts;