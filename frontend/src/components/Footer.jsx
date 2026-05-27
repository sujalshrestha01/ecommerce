import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 bg-white rounded-2xl flex items-center justify-center">
                <span className="text-black font-black text-3xl tracking-tighter">M</span>
              </div>
              <span className="font-bold text-3xl tracking-[-1px]">MyShop</span>
            </div>
            <p className="text-zinc-400 max-w-xs">
              Premium essentials for the modern lifestyle. 
              Quality products, timeless design.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-lg">Shop</h4>
            <div className="flex flex-col gap-3 text-zinc-400">
              <Link to="/" className="hover:text-white transition-colors">New Arrivals</Link>
              <Link to="/" className="hover:text-white transition-colors">Best Sellers</Link>
              <Link to="/" className="hover:text-white transition-colors">Collections</Link>
              <Link to="/" className="hover:text-white transition-colors">All Products</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-lg">Support</h4>
            <div className="flex flex-col gap-3 text-zinc-400">
              <Link to="/" className="hover:text-white transition-colors">Contact Us</Link>
              <Link to="/" className="hover:text-white transition-colors">Shipping Policy</Link>
              <Link to="/" className="hover:text-white transition-colors">Return Policy</Link>
              <Link to="/" className="hover:text-white transition-colors">FAQs</Link>
              <Link to="/" className="hover:text-white transition-colors">Track Order</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-lg">Company</h4>
            <div className="flex flex-col gap-3 text-zinc-400">
              <Link to="/" className="hover:text-white transition-colors">About Us</Link>
              <Link to="/" className="hover:text-white transition-colors">Careers</Link>
              <Link to="/" className="hover:text-white transition-colors">Journal</Link>
              <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} MyShop. All rights reserved.
          </p>

          {/* Social Links - Text only (no deprecated icons) */}
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">X</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">Facebook</a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors">YouTube</a>
          </div>

          {/* Payment Info */}
          <div className="flex items-center gap-6 text-zinc-500 text-sm">
            <span>We Accept : esewa</span>
            <div className="flex gap-5 text-xl">
 
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;