import { Outlet, Link, useLocation } from "react-router-dom";
import { Bell, Settings, Layers } from "lucide-react";

export default function Layout() {
  const location = useLocation();

  const navLinks = [
    { name: "Início", path: "/" },
    { name: "Explorar", path: "/explore" },
    { name: "Favoritos", path: "/favorites" },
    { name: "Suporte", path: "/support" },
  ];

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm flex justify-between items-center px-4 md:px-8 h-16">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Layers className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-black text-blue-900 font-headline tracking-tight hidden sm:block">
              Gestão 360
            </span>
          </Link>

          <div className="hidden md:flex ml-8 gap-6">
            {navLinks.map((link) => {
              const isActive =
                location.pathname === link.path ||
                (link.path !== "/" && location.pathname.startsWith(link.path));
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`font-headline font-bold tracking-tight transition-colors pb-1 ${
                    isActive
                      ? "text-blue-700 border-b-2 border-blue-700"
                      : "text-slate-600 hover:text-blue-600"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-slate-100 transition-colors rounded-full text-tertiary">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-slate-100 transition-colors rounded-full text-tertiary">
            <Settings className="w-5 h-5" />
          </button>
          <div className="h-8 w-px bg-surface-container-high mx-2"></div>
          <div className="flex items-center gap-3 pl-2">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-on-surface leading-none">
                Operador Master
              </p>
              <p className="text-[10px] text-tertiary uppercase tracking-wider">
                Online
              </p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="Avatar"
              className="w-9 h-9 rounded-full object-cover border-2 border-primary-fixed"
            />
          </div>
        </div>
      </nav>

      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      <footer className="bg-surface-container-low border-t border-surface-container-high py-12 px-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-primary/20 rounded flex items-center justify-center">
              <Layers className="text-primary w-4 h-4" />
            </div>
            <span className="font-headline font-bold text-on-surface-variant">
              Multi Vendas 360º
            </span>
          </div>
          <div className="flex gap-8 text-sm text-tertiary font-medium">
            <a href="#" className="hover:text-primary transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Termos de Uso
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Suporte Interno
            </a>
          </div>
          <div className="text-xs text-tertiary/60">
            © 2024 Gestão 360. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
