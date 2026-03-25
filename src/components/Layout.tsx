import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { logout } from '../features/authSlice';
import { ShoppingCart, User, LogOut, ShoppingBasket, UserCircle } from 'lucide-react';

const Layout: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { totalQuantity } = useAppSelector((state) => state.cart);
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-2 font-bold text-2xl text-blue-600">
                <ShoppingBasket  className="h-8 w-8" />
                <span>EasyShop</span>
              </Link>
              <nav className="hidden md:flex gap-6">
                <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium">
                  Products
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    {user?.image ? (
                      <img
                        src={user.image}
                        alt={user.firstName || ''}
                        className="h-8 w-8 rounded-full border border-gray-200 object-cover"
                      />
                    ) : (
                      <div className="h-8 w-8 rounded-full border border-gray-200 flex items-center justify-center bg-gray-100">
                        <UserCircle className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                    <span className="hidden sm:inline">Hi, {user?.firstName}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors"
                    title="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-blue-600"
                >
                  <User className="h-5 w-5" />
                  <span>Login</span>
                </Link>
              )}

              <Link
                to="/checkout"
                className="group relative p-2 text-gray-500 hover:text-blue-600 transition-colors"
              >
                <ShoppingCart className="h-6 w-6" />
                {totalQuantity > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white group-hover:bg-blue-500">
                    {totalQuantity}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} EasyShop.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
