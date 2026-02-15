import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="flex justify-between items-center p-6 bg-white shadow-md sticky top-0 z-50">
    <h1 className="text-2xl font-bold text-red-600">Travel <span className="text-blue-800">Nepal</span></h1>
    <div className="space-x-6 font-medium">
      <Link to="/" className="hover:text-red-500">Home</Link>
      <Link to="/about" className="hover:text-red-500">About</Link>
      <Link to="/blog" className="hover:text-red-500">Blog</Link>
      <Link to="/contact" className="hover:text-red-500">Contact</Link>
    </div>
  </nav>
);

export default Navbar;