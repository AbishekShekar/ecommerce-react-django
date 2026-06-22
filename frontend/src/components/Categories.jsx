import { useEffect, useState } from "react";
import API from "../services/api";
import CategoryCard from "./CategoryCard";

function Categories() {

  const [categories, setCategories] = useState([]);

  useEffect(() => {

    API.get("categories/")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.error(error);
      });

  }, []);
console.log(categories);
  return (
    <section className="max-w-7xl mx-auto py-16 px-6">

      <h2 className="text-3xl font-bold mb-10">
        Shop by Categories
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

        {categories.map((category) => (

         <div
  key={category.id}
  className="bg-white rounded-xl shadow p-5 text-center"
>
  <h3>{category.name}</h3>
</div>

        ))}

      </div>

    </section>
  );
}

export default Categories;