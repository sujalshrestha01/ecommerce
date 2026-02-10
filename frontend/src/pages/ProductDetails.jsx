import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios.jsx";
import { CartContext } from "../context/CartContext.jsx";
import toast from "react-hot-toast";

const ProductDetails = () => {
  const { id } = useParams(); // get product id from URL
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);
    const handleAdd = (e) => {
      e.stopPropagation(); // prevent navigating when clicking "Add to Cart"
      addToCart(product);
      toast.success(`${product.name} added to cart!`);
    };
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`); // API call to get product by id
        setProduct(res.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();

  }, [id]);
  
  if (!product) return <p>Loading...</p>;

  

  return (
    <div className="max-w-2xl mx-auto p-5">
      <img
        src={product.image}
        className="w-full h-64 object-cover rounded"
      />
      <h1 className="text-2xl font-bold mt-4">{product.name}</h1>
      <p className="text-gray-700 mt-2">Rs. {product.price}</p>
      <p className="mt-4">{product.description}</p>
      <p className="mt-2 text-sm text-gray-500">
        Stock: {product.stock}
      </p>

       <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-3 py-1 mt-2 rounded hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetails;
