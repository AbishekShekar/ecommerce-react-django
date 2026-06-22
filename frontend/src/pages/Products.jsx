import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { Link } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";

function Products() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [searchParams] = useSearchParams();

    const category = searchParams.get("category") || "";

    useEffect(() => {

    API.get(`products/?search=${search}&category=${category}`)

        .then((response) => {
            setProducts(response.data);
        })

        .catch((error) => {
            console.error(error);
        });

    }, [search, category]);

    return (
        <Layout>
                <div className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="text-4xl font-bold mb-8">
                All Products
            </h1>

            <SearchBar onSearch={setSearch} />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">

                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}

            </div>

        </div>
        </Layout>
    );
}

export default Products;