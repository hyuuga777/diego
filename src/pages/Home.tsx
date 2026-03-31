import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ArrowRight,
  BookmarkPlus,
  PlayCircle,
  Phone,
  Users,
  AudioLines,
  MessageCircle,
  Settings,
} from "lucide-react";
import { categories, articles } from "../data/mockData";

export default function Home() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const featuredArticles = articles.slice(0, 3);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Phone":
        return <Phone className="w-8 h-8" />;
      case "Users":
        return <Users className="w-8 h-8" />;
      case "AudioLines":
        return <AudioLines className="w-8 h-8" />;
      case "MessageCircle":
        return <MessageCircle className="w-8 h-8" />;
      case "Settings":
        return <Settings className="w-8 h-8" />;
      default:
        return <FileText className="w-8 h-8" />;
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-surface py-24 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-headline font-extrabold text-primary tracking-tight mb-12">
            Como podemos ajudar hoje?
          </h1>

          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute inset-0 bg-primary/10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
            <div className="relative flex items-center h-16 md:h-20 bg-surface-container-lowest soft-elevation rounded-2xl px-6">
              <Search className="text-tertiary w-8 h-8" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 text-xl font-body text-on-surface placeholder:text-tertiary/60 px-4 focus:outline-none"
                placeholder="Pesquise por procedimentos, scripts ou ferramentas..."
              />
              <kbd className="hidden md:flex items-center gap-1 px-3 py-1 bg-surface-container-low border border-outline-variant rounded-lg text-xs font-medium text-tertiary">
                <span className="text-base">⌘</span> K
              </kbd>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="text-sm font-medium text-tertiary">
              Mais buscados:
            </span>
            <button
              onClick={() => navigate("/search?q=Script Fechamento")}
              className="px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold hover:bg-secondary-container transition-colors"
            >
              Script Fechamento
            </button>
            <button
              onClick={() => navigate("/search?q=Setup WhatsApp")}
              className="px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold hover:bg-secondary-container transition-colors"
            >
              Setup WhatsApp
            </button>
            <button
              onClick={() => navigate("/search?q=Recuperação Leads")}
              className="px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold hover:bg-secondary-container transition-colors"
            >
              Recuperação Leads
            </button>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-8 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/search?category=${cat.name}`)}
              className="group flex flex-col items-center justify-center p-8 bg-surface-container-lowest rounded-2xl soft-elevation hover:bg-primary transition-all duration-300"
            >
              <div className="w-16 h-16 bg-surface-container-low rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors text-primary group-hover:text-white">
                {getIcon(cat.icon)}
              </div>
              <span className="font-headline font-bold text-on-surface group-hover:text-white transition-colors">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Content */}
      <section className="max-w-7xl mx-auto px-8 pb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-headline font-extrabold text-on-surface tracking-tight">
              Conteúdos em Destaque
            </h2>
            <p className="text-tertiary mt-2">
              Os artigos e guias mais acessados pela equipe de vendas.
            </p>
          </div>
          <button
            onClick={() => navigate("/search")}
            className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all"
          >
            Ver todos
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => navigate(`/article/${article.id}`)}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden soft-elevation border border-transparent hover:border-primary/20 transition-all group cursor-pointer flex flex-col"
            >
              <div className="h-48 w-full overflow-hidden relative">
                <img
                  src={article.thumbnailUrl}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {article.videoUrl && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <PlayCircle className="w-12 h-12 text-white opacity-80" />
                  </div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-widest">
                    {article.category}
                  </span>
                  <span className="text-[10px] text-tertiary">
                    • 5 min de leitura
                  </span>
                </div>
                <h3 className="text-xl font-headline font-bold text-on-surface mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-sm text-tertiary leading-relaxed mb-6 line-clamp-3 flex-1">
                  {article.shortDescription}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex -space-x-2">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      alt="Author"
                      className="w-6 h-6 rounded-full border-2 border-white"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      alt="Author"
                      className="w-6 h-6 rounded-full border-2 border-white"
                    />
                  </div>
                  <BookmarkPlus className="text-tertiary group-hover:text-primary w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
