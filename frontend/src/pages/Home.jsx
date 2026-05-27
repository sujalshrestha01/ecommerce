import { useEffect, useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import image1 from "../assets/image1.png"
import image2 from "../assets/image2.png"
import image3 from "../assets/image3.jpg"

 const images = [image1, image2, image3];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [sortOption, setSortOption] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

 const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Changes image every 5 seconds

    return () => clearInterval(timer);
  }, []);

  // Fetch products from backend with search
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setLoading(true);
      api
        .get(`/products?search=${encodeURIComponent(search)}`)
        .then((res) => {
          setProducts(res.data || []);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Failed to fetch products:", err);
          setLoading(false);
        });
    }, 350);

    return () => clearTimeout(delayDebounce);
  }, [search]);

  // Client-side filtering + sorting
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category Filter
    if (selectedCategory !== "All") {
      result = result.filter(
        (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Price Range Filter
    const minPrice = parseFloat(priceRange.min) || 0;
    const maxPrice = parseFloat(priceRange.max) || Infinity;

    result = result.filter((p) => {
      const price = parseFloat(p.price) || 0;
      return price >= minPrice && price <= maxPrice;
    });

    // Sorting
    if (sortOption === "price-low") {
      result.sort((a, b) => (parseFloat(a.price) || 0) - (parseFloat(b.price) || 0));
    } else if (sortOption === "price-high") {
      result.sort((a, b) => (parseFloat(b.price) || 0) - (parseFloat(a.price) || 0));
    } else {
      // Newest first (using _id as fallback)
      result.sort((a, b) => (b._id || "").localeCompare(a._id || ""));
    }

    return result;
  }, [products, selectedCategory, priceRange, sortOption]);

  // Dynamic categories
  const categories = useMemo(() => {
    const cats = products.map((p) => p.category).filter(Boolean);
    return ["All", ...new Set(cats)];
  }, [products]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setPriceRange({ min: "", max: "" });
    setSortOption("newest");
    setShowFilters(false);
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-zinc-950 z-10" />
        {/* Slideshow Images */}
      {images.map((img, index) => (
        <img
          key={index} // Using index as key since the imported assets provide unique references
          src={img}   // Passing the imported asset variable directly to src
          alt={`Hero Slide ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100 z-0' : 'opacity-0 -z-10'
          }`}
        />
      ))}

        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
          <div className="inline-block bg-white/10 backdrop-blur-md text-xs font-bold tracking-widest px-8 py-3 rounded-3xl border border-white/20 mb-8">
            SPRING 2026 COLLECTION — NOW LIVE
          </div>

          <h1 className="text-6xl md:text-7xl font-black tracking-tighter leading-none mb-6">
            UPGRADE YOUR<br />
            <span className="bg-gradient-to-r from-white to-zinc-300 bg-clip-text text-transparent">EVERYDAY</span>
          </h1>

          <p className="text-xl text-zinc-400 max-w-lg mx-auto mb-10">
            Discover premium essentials crafted for the modern lifestyle.
          </p>

          <button
            onClick={() => document.getElementById("products-section").scrollIntoView({ behavior: "smooth" })}
            className="bg-white text-black px-10 py-4 rounded-3xl font-semibold text-lg hover:scale-105 transition-all active:scale-95"
          >
            Shop the Collection
          </button>
        </div>
      </section>

      {/* Sticky Search + Filter Bar */}
      <div className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-zinc-900 border border-white/10 focus:border-white/30 rounded-3xl py-4 pl-14 pr-6 text-base placeholder:text-zinc-500 outline-none transition-all"
              />
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-3 border border-white/20 hover:border-white/40 px-6 py-3 rounded-3xl text-sm font-medium transition-all hover:bg-white/5"
              >
                <SlidersHorizontal size={18} />
                Filters
              </button>

              <div className="text-sm text-zinc-400 font-medium whitespace-nowrap hidden md:block">
                {filteredProducts.length} products
              </div>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-6 p-6 bg-zinc-900 border border-white/10 rounded-3xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold">Filters</h3>
                <button
                  onClick={resetFilters}
                  className="text-sm text-zinc-400 hover:text-white flex items-center gap-1"
                >
                  <X size={16} /> Reset All
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Category */}
                <div>
                  <p className="text-sm text-zinc-400 mb-3">Category</p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-5 py-2 rounded-2xl text-sm transition-all ${
                          selectedCategory === cat
                            ? "bg-white text-black font-medium"
                            : "bg-zinc-800 hover:bg-zinc-700"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <p className="text-sm text-zinc-400 mb-3">Price Range (Rs.)</p>
                  <div className="flex gap-4">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                      className="bg-zinc-800 border border-white/10 rounded-2xl px-4 py-3 w-full text-sm outline-none focus:border-white/30"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                      className="bg-zinc-800 border border-white/10 rounded-2xl px-4 py-3 w-full text-sm outline-none focus:border-white/30"
                    />
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <p className="text-sm text-zinc-400 mb-3">Sort By</p>
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="bg-zinc-800 border border-white/10 rounded-2xl px-5 py-3 w-full text-sm outline-none focus:border-white/30"
                  >
                    <option value="newest">Newest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Products Section */}
      <main id="products-section" className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && !loading && (
          <div className="text-center py-24">
            <p className="text-2xl text-zinc-400">No products match your filters</p>
            <button
              onClick={resetFilters}
              className="mt-8 px-8 py-3 border border-white/20 hover:bg-white/5 rounded-3xl text-sm transition-all"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse bg-zinc-900 rounded-3xl overflow-hidden">
                <div className="aspect-[4/4.2] bg-zinc-800" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-zinc-800 rounded w-4/5" />
                  <div className="h-6 bg-zinc-800 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;