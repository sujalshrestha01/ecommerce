import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
  const { login, user } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate("/"); // go to home page if already logged in
  }, [user]);

  const submit = async () => {
    if (!form.email || !form.password) {
      toast.error("Email and password are required");
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post("/auth/login", form);
      login(data.user, data.token); // update AuthContext
      toast.success("Login successful!");
      navigate("/"); // redirect to home
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-sm mx-auto mt-20">
      <input
        placeholder="Email"
        className="w-full border p-2 mb-2 rounded"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="Password"
        type="password"
        className="w-full border p-2 mb-2 rounded"
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
      />
      <button
        onClick={submit}
        disabled={loading}
        className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </div>
  );
};

export default Login;
