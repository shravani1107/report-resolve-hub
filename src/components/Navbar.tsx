import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Recycle, LayoutDashboard, FileWarning, CheckCircle, LogOut, MapPin, Phone } from 'lucide-react';
import { useAuth } from '@/store/useStore';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { userName, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const links = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/report', label: 'Report Issue', icon: FileWarning },
    { to: '/reports', label: 'All Reports', icon: CheckCircle },
    { to: '/map', label: 'Map', icon: MapPin },
    { to: '/contact', label: 'Contact', icon: Phone },
  ];

  return (
    <nav className="bg-navbar text-navbar-foreground shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/dashboard" className="flex items-center gap-2 font-bold text-lg">
            <Recycle className="h-6 w-6 text-success" />
            <span>Smart Waste Management</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {links.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === to
                    ? 'bg-sidebar-accent text-success'
                    : 'hover:bg-sidebar-accent/50'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-success flex items-center justify-center text-success-foreground text-sm font-bold">
                {userName.charAt(0)}
              </div>
              <span className="hidden sm:inline text-sm font-medium">{userName}</span>
            </div>
            <button onClick={handleLogout} className="p-2 rounded-md hover:bg-sidebar-accent/50 transition-colors">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden flex gap-1 pb-3">
          {links.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex-1 flex items-center justify-center gap-1 px-2 py-2 rounded-md text-xs font-medium transition-colors ${
                location.pathname === to
                  ? 'bg-sidebar-accent text-success'
                  : 'hover:bg-sidebar-accent/50'
              }`}
            >
              <Icon className="h-3 w-3" />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
