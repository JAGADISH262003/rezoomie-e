
import { NavLink, useLocation } from 'react-router-dom';
import { Home, FileText, LayoutDashboard, LayoutTemplate, Files, Folder, PenSquare, GalleryHorizontal, User, Settings as SettingsIcon } from 'lucide-react';
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', name: 'Home', icon: Home },
  { path: '/resume-builder', name: 'Resume Builder', icon: FileText },
  { path: '/portfolio-creator', name: 'Portfolio Creator', icon: LayoutDashboard },
  { path: '/templates', name: 'Templates', icon: LayoutTemplate },
  { path: '/my-resumes', name: 'My Resumes', icon: Files },
  { path: '/my-portfolios', name: 'My Portfolios', icon: Folder },
  { path: '/editor', name: 'Editor', icon: PenSquare },
  { path: '/collection', name: 'My Collection', icon: GalleryHorizontal },
  { path: '/account', name: 'Account', icon: User },
  { path: '/settings', name: 'Settings', icon: SettingsIcon },
];

const Sidebar = () => {
  const location = useLocation();
  const { open } = useSidebar();

  return (
    <ShadcnSidebar collapsible="icon">
      <SidebarHeader className={cn("p-4 flex items-center", open ? "justify-between" : "justify-center")}>
          { open && <h1 className="text-2xl font-bold text-primary">Rezoomie</h1> }
          <SidebarTrigger />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.name}>
                <SidebarMenuButton asChild isActive={location.pathname === item.path} tooltip={item.name}>
                    <NavLink to={item.path} end className="group">
                        <item.icon className="group-hover:animate-wave-dance" />
                        <span>{item.name}</span>
                    </NavLink>
                </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </ShadcnSidebar>
  );
};

export default Sidebar;
