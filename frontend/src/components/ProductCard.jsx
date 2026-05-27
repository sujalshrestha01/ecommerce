import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ShoppingCart, Heart } from "lucide-react";


const Stars = ({ value }) => (
  <div className="flex gap-0.5">
    {[1,2,3,4,5].map(s => (
      <span key={s} className={`text-sm ${s <= Math.round(value) ? "text-amber-400" : "text-zinc-600"}`}>★</span>
    ))}
  </div>
);

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleCardClick = () => {
    navigate(`/products/${product._id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer hover:-translate-y-1 shadow-xl"
    >
      <div className="relative overflow-hidden aspect-[4/4.2]">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <button onClick={handleAddToCart} className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-2xl opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-zinc-200 shadow-lg">
          <ShoppingCart size={20} />
        </button>
        <button className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-black/70">
          <Heart size={18} className="text-white" />
        </button>
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-lg leading-tight line-clamp-2 group-hover:text-white transition-colors">{product.name}</h3>

        {/* ADD THIS BLOCK: */}
        {product.numReviews > 0 && (
          <div className="flex items-center gap-2 mt-2">
            <Stars value={product.averageRating} />
            <span className="text-xs text-zinc-500">({product.numReviews})</span>
          </div>
        )}

        <div className="mt-3 flex items-center justify-between">
          <p className="text-2xl font-bold text-white">Rs. {product.price?.toLocaleString()}</p>
          {product.originalPrice && (
            <p className="text-sm text-zinc-500 line-through">Rs. {product.originalPrice.toLocaleString()}</p>
          )}
        </div>
        {product.category && (
          <p className="text-xs text-zinc-500 mt-2 uppercase tracking-widest">{product.category}</p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;