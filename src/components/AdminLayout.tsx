import { Outlet, Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  PlayCircle,
  Folder,
  Users,
  LogOut,
  Plus,
  Bell,
  ChevronRight,
  Layers,
} from "lucide-react";

export default function AdminLayout() {
  const location = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
    { icon: FileText, label: "Artigos", path: "/admin/posts" },
    { icon: PlayCircle, label: "Vídeos", path: "/admin/videos" },
    { icon: Folder, label: "Categorias", path: "/admin/categories" },
    { icon: Users, label: "Usuários", path: "/admin/users" },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background font-body text-on-surface">
      {/* Sidebar */}
      <aside className="h-screen w-64 bg-slate-50 border-r border-slate-200 flex flex-col p-4 gap-2 shrink-0">
        <div className="flex items-center gap-3 px-2 py-6 mb-4">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-xl shadow-sm">
            <Layers className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-blue-800 font-headline leading-tight">
              Gestão 360
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
              Painel Administrativo
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ease-in-out font-medium text-sm ${
                  isActive
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto px-2 pb-4">
          <Link
            to="/admin/posts/new"
            className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl font-bold text-sm shadow-sm transition-all hover:opacity-90 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Conteúdo</span>
          </Link>
        </div>

        <div className="border-t border-slate-200 pt-4 px-2">
          <Link
            to="/admin/settings"
            className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-blue-600 transition-all duration-200 ease-in-out font-medium text-sm"
          >
            <Settings className="w-5 h-5" />
            <span>Configurações</span>
          </Link>
          <Link
            to="/admin/login"
            className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-error transition-all duration-200 ease-in-out font-medium text-sm"
          >
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Topbar */}
        <header className="h-16 flex justify-between items-center px-8 bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-sm">Painel</span>
            <ChevronRight className="text-slate-300 w-4 h-4" />
            <span className="text-blue-700 font-bold text-sm font-headline">
              {navItems.find((i) => location.pathname.startsWith(i.path))
                ?.label || "Configurações"}
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group cursor-pointer">
              <Bell className="text-slate-400 group-hover:text-primary transition-colors w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full ring-2 ring-white"></span>
            </div>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-900 group-hover:text-primary transition-colors">
                  Admin Multi Vendas
                </p>
                <p className="text-[10px] text-slate-500">Gestor de Conteúdo</p>
              </div>
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="Admin Avatar"
                className="w-10 h-10 rounded-full object-cover border-2 border-transparent group-hover:border-primary transition-all"
              />
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

// Need to import Settings here since it wasn't in the initial import list
import { Settings } from "lucide-react";
