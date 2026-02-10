import { useEffect, useState } from "react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get(`/products?search=${search}`) 
      .then(res => setProducts(res.data));
  }, [search]);

  return (
    <div className="p-4 ">
      <div className=" bg-white py-1  top-16 w-[98%]">

      <input
        className="border p-2 mb-4 w-full  m-auto bg-white"
        placeholder="Search product..."
        onChange={(e) => setSearch(e.target.value)}
      />
      </div>

      <div className="grid grid-cols-4 gap-4 mt-2">
        {products?.map(p => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default Home;
