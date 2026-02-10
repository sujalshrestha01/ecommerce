import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, addToCart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="p-8 text-center text-gray-600">
        <h2 className="text-2xl font-bold mb-2">Your Cart is Empty</h2>
        <p>Add some products to see them here.</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item._id}
            className="flex items-center justify-between border p-4 rounded shadow-sm"
          >
            {/* Product Info */}
            <div className="flex items-center space-x-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-gray-500">Rs. {item.price}</p>
              </div>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => removeFromCart(item._id)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                −
              </button>
              <span className="px-2">{item.qty}</span>
              <button
                onClick={() => addToCart(item)}
                className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
              >
                +
              </button>
            </div>

            {/* Subtotal */}
            <div className="font-bold">Rs. {item.price * item.qty}</div>
          </div>
        ))}
      </div>

      {/* Total & Checkout */}
      <div className="mt-6 flex justify-between items-center border-t pt-4">
        <h2 className="text-2xl font-bold">Total: Rs. {total}</h2>
        <Link to="/checkout">
          <button className="bg-blue-600 text-white px-4 py-2 rounded mt-4">
            Checkout
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Cart;
