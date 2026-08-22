import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('userInfo');
            navigate('/login');
            window.location.reload();
        }
    };

    return (
        <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
                <Link to="/" className="text-2xl font-extrabold text-blue-600 tracking-tight">
                    AdminPanel.
                </Link>
            </div>
            
            <div className="flex items-center gap-6">
                <span className="text-gray-600 font-medium">
                    Hello, <span className="text-gray-900 font-bold">{userInfo?.username}</span>
                </span>
                <Link 
                    to="/product/new" 
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition shadow-sm"
                >
                    + Add Product
                </Link>
                <button 
                    onClick={handleLogout} 
                    className="text-red-500 hover:text-red-700 font-medium transition border border-transparent hover:border-red-100 px-3 py-2 rounded-lg"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;