import { useCart } from "../context/CartContext";

function Checkout() {

    const { cartItems } = useCart();

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="max-w-5xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-8">
                Checkout
            </h1>

            <div className="grid md:grid-cols-2 gap-10">

                {/* Shipping */}

                <div>

                    <h2 className="text-2xl font-semibold mb-5">
                        Shipping Address
                    </h2>

                    <input
                        placeholder="Full Name"
                        className="w-full border p-3 rounded mb-4"
                    />

                    <input
                        placeholder="Phone Number"
                        className="w-full border p-3 rounded mb-4"
                    />

                    <textarea
                        placeholder="Address"
                        className="w-full border p-3 rounded mb-4"
                    />

                    <input
                        placeholder="City"
                        className="w-full border p-3 rounded mb-4"
                    />

                    <input
                        placeholder="State"
                        className="w-full border p-3 rounded mb-4"
                    />

                    <input
                        placeholder="Pincode"
                        className="w-full border p-3 rounded"
                    />

                </div>

                {/* Order Summary */}

                <div>

                    <h2 className="text-2xl font-semibold mb-5">
                        Order Summary
                    </h2>

                    {cartItems.map(item => (

                        <div
                            key={item.id}
                            className="flex justify-between py-2 border-b"
                        >

                            <span>

                                {item.name}

                                ×

                                {item.quantity}

                            </span>

                            <span>

                                ₹{item.price * item.quantity}

                            </span>

                        </div>

                    ))}

                    <div className="text-2xl font-bold mt-6">

                        Total : ₹{total.toFixed(2)}

                    </div>

                    <button
                        className="w-full mt-8 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
                    >
                        Place Order
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Checkout;