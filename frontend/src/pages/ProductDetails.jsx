import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../services/api";

function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);

    useEffect(() => {
        API.get(`products/${id}/`)
            .then((response) => {
                setProduct(response.data);
            })
            .catch((error) => {
                console.error(error);
            });
    }, [id]);

    if (!product) {
        return (
            <div className="text-center mt-20 text-2xl">
                Loading...
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-12">

            <div className="grid md:grid-cols-2 gap-10">

                <div>

                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full rounded-xl shadow"
                    />

                </div>

                <div>

                    <h1 className="text-4xl font-bold">
                        {product.name}
                    </h1>

                    <p className="text-3xl text-blue-600 mt-5">
                        ₹{product.price}
                    </p>

                    <p className="mt-6 text-gray-600">
                        {product.description}
                    </p>

                    <p className="mt-4">
                        Stock :
                        <span className="font-semibold">
                            {" "}
                            {product.stock}
                        </span>
                    </p>

                    <button
                      onClick={() => addToCart(product)}
                      className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                    >
                      Add to Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;