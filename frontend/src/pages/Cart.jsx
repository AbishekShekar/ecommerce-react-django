import { useCart } from "../context/CartContext";

function Cart() {
    const {
        cartItems,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
    } = useCart();

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="max-w-6xl mx-auto py-10 px-6">
            <h1 className="text-3xl font-bold mb-8">
                Shopping Cart
            </h1>

            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    {cartItems.map((item) => (
                        <div
                            key={item.id}
                            className="flex justify-between items-center border-b py-4"
                        >
                            <div>
                                <h3 className="font-semibold">
                                    {item.name}
                                </h3>

                                <p>₹{item.price}</p>
                            </div>

                            <div className="flex gap-3 items-center">
                                <button
                                    onClick={() =>
                                        decreaseQuantity(item.id)
                                    }
                                    className="px-3 py-1 bg-gray-200 rounded"
                                >
                                    -
                                </button>

                                <span>{item.quantity}</span>

                                <button
                                    onClick={() =>
                                        increaseQuantity(item.id)
                                    }
                                    className="px-3 py-1 bg-gray-200 rounded"
                                >
                                    +
                                </button>

                                <button
                                    onClick={() =>
                                        removeFromCart(item.id)
                                    }
                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="mt-8 text-2xl font-bold">
                        Total: ₹{total.toFixed(2)}
                    </div>
                </>
            )}
        </div>
    );
}

export default Cart;