import { useEffect, useState } from "react";
import api from "../api/axios";
import { useCallback } from "react";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    stock: ""
  });
  const [editingId, setEditingId] = useState(null);

 
const fetchProducts = useCallback(async () => {
  const { data } = await api.get("/products");
  setProducts(data);
}, []);

useEffect(() => {
  fetchProducts();
}, [fetchProducts]);

  const submitHandler = async () => {
    if (editingId) {
      await api.put(`/products/${editingId}`, form);
    } else {
      await api.post("/products", form);
    }

    setForm({ name: "", price: "", description: "", image: "", stock: "" });
    setEditingId(null);
    fetchProducts();
  };

  const editHandler = (product) => {
    setEditingId(product._id);
    setForm(product);
  };

  const deleteHandler = async (id) => {
    if (confirm("Delete this product?")) {
      await api.delete(`/products/${id}`);
      fetchProducts();
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      {/* Add / Edit Product */}
      <div className="border p-4 mb-6">
        <h2 className="font-semibold mb-2">
          {editingId ? "Edit Product" : "Add Product"}
        </h2>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="border p-2 w-full mb-2"
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          className="border p-2 w-full mb-2"
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        <input
          className="border p-2 w-full mb-2"
          placeholder="Stock"
          type="number"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />

        <textarea
          className="border p-2 w-full mb-2"
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button
          onClick={submitHandler}
          className="bg-blue-600 text-white px-4 py-2"
        >
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </div>

      {/* Product List */}
      <div>
        <h2 className="text-xl font-semibold mb-2">All Products</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Name</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Stock</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td className="border p-2">{p.name}</td>
                <td className="border p-2">Rs. {p.price}</td>
                <td className="border p-2">{p.stock}</td>
                <td className="border p-2">
                  <button
                    onClick={() => editHandler(p)}
                    className="bg-yellow-500 text-white px-2 py-1 mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteHandler(p._id)}
                    className="bg-red-600 text-white px-2 py-1"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
