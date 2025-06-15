
import { NavLink } from 'react-router-dom';
import { Home, FileText, LayoutDashboard, LayoutTemplate, Files, Folder, PenSquare, Eye, User, Settings as SettingsIcon } from 'lucide-react';

const navItems = [
  { path: '/', name: 'Home', icon: Home },
  { path: '/resume-builder', name: 'Resume Builder', icon: FileText },
  { path: '/portfolio-creator', name: 'Portfolio Creator', icon: LayoutDashboard },
  { path: '/templates', name: 'Templates', icon: LayoutTemplate },
  { path: '/my-resumes', name: 'My Resumes', icon: Files },
  { path: '/my-portfolios', name: 'My Portfolios', icon: Folder },
  { path: '/editor', name: 'Editor', icon: PenSquare },
  { path: '/preview', name: 'Preview', icon: Eye },
  { path: '/account', name: 'Account', icon: User },
  { path: '/settings', name: 'Settings', icon: SettingsIcon },
];

const Sidebar = () => {
  return (
    <div className="w-64 bg-sidebar text-sidebar-foreground flex flex-col h-screen fixed border-r border-sidebar-border shadow-lg">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary">Rezoomie</h1>
      </div>
      <nav className="flex-1 px-4 py-2">
        <ul>
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 my-1 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  }`
                }
                end
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
