import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom"; // import navigate
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate(); // initialize navigate

  const handleAdd = (e) => {
    e.stopPropagation(); // prevent navigating when clicking "Add to Cart"
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleClick = () => {
    navigate(`/products/${product._id}`); // navigate to product details page
  };

  return (
    <div
      className=" p-3 rounded-xl border border-gray-300 shadow-lg cursor-pointer"
      onClick={handleClick}
    >
      <img
        src={product.image}
        className="h-40 w-full object-cover rounded"
      />
      <h3 className="font-bold mt-2">{product.name}</h3>
      <p className="text-gray-700">Rs. {product.price}</p>
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-3 py-1 mt-2 rounded hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
