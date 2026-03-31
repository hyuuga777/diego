import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Search,
  Filter,
  Play,
  FileText,
  Clock,
  ThumbsUp,
  HelpCircle,
  PlusCircle,
} from "lucide-react";
import { articles } from "../data/mockData";
import { Article } from "../types";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const navigate = useNavigate();

  const [results, setResults] = useState<Article[]>([]);
  const [localQuery, setLocalQuery] = useState(query);

  useEffect(() => {
    // Simple mock search logic
    let filtered = articles;
    if (query) {
      const lowerQuery = query.toLowerCase();
      filtered = filtered.filter(
        (a) =>
          a.title.toLowerCase().includes(lowerQuery) ||
          a.tags.some((t) => t.toLowerCase().includes(lowerQuery)) ||
          a.shortDescription.toLowerCase().includes(lowerQuery),
      );
    }
    if (category) {
      filtered = filtered.filter((a) => a.category === category);
    }
    setResults(filtered);
    setLocalQuery(query);
  }, [query, category]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(localQuery)}`);
  };

  return (
    <div className="pt-8 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Search & Filter Area */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="w-full md:max-w-2xl">
          <h1 className="font-headline text-3xl font-extrabold text-primary mb-4 tracking-tight">
            Resultados para "{query || category || "Todos"}"
          </h1>
          <form onSubmit={handleSearch} className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors w-6 h-6" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-4 bg-surface-container-lowest rounded-xl border-none shadow-sm focus:ring-2 focus:ring-primary/20 text-on-surface font-medium placeholder:text-outline/50 transition-all focus:outline-none"
              placeholder="Pesquisar..."
            />
          </form>
        </div>
        <div className="flex gap-2">
          <span className="px-4 py-2 bg-secondary-fixed text-on-secondary-fixed text-xs font-bold rounded-full uppercase tracking-wider flex items-center">
            {results.length} Resultados
          </span>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-low text-on-surface-variant text-sm font-semibold rounded-lg hover:bg-surface-container-high transition-colors">
            <Filter className="w-5 h-5" />
            Filtrar
          </button>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 gap-8">
        {results.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-tertiary text-lg">
              Nenhum resultado encontrado para sua busca.
            </p>
          </div>
        ) : (
          results.map((article) => (
            <article
              key={article.id}
              className="group bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col md:flex-row shadow-sm hover:shadow-md transition-all border-none"
            >
              <div className="relative md:w-2/5 aspect-video md:aspect-auto overflow-hidden bg-slate-900 shrink-0">
                <img
                  src={article.thumbnailUrl}
                  alt={article.title}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                />
                {article.videoUrl ? (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/20 group-hover:bg-primary/10 transition-colors">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                        <Play className="text-white w-8 h-8 fill-current" />
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold rounded">
                      04:20
                    </div>
                  </>
                ) : (
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary/40 backdrop-blur-md p-2 rounded-lg flex items-center justify-center">
                      <FileText className="text-white w-6 h-6" />
                    </span>
                  </div>
                )}
              </div>

              <div className="p-8 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] font-black uppercase tracking-widest text-secondary bg-secondary-fixed px-2 py-0.5 rounded">
                      {article.category}
                    </span>
                    <span className="text-outline/40 text-xs">•</span>
                    <span className="text-tertiary text-xs font-medium">
                      Postado há 2 dias
                    </span>
                  </div>
                  <h2 className="font-headline text-2xl font-bold text-primary mb-3 leading-tight">
                    {article.title}
                  </h2>
                  <p className="text-on-surface-variant text-base leading-relaxed line-clamp-2 mb-6">
                    {article.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-surface-container-low text-tertiary text-xs font-bold rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-surface-container-low">
                  <div className="flex items-center gap-2">
                    {article.videoUrl ? (
                      <>
                        <Play className="text-primary w-4 h-4" />
                        <span className="text-xs font-semibold text-tertiary">
                          {article.views} visualizações
                        </span>
                      </>
                    ) : (
                      <>
                        <Clock className="text-primary w-4 h-4" />
                        <span className="text-xs font-semibold text-tertiary">
                          Leitura de 5 min
                        </span>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => navigate(`/article/${article.id}`)}
                    className="px-6 py-2.5 rounded-lg border-2 border-primary text-primary font-bold text-sm hover:bg-primary hover:text-white transition-all active:scale-95"
                  >
                    Ler mais
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Footer Note */}
      <div className="mt-16 text-center">
        <p className="text-on-surface-variant text-sm font-medium mb-6">
          Não encontrou o que procurava?
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="flex items-center justify-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-lg shadow-sm hover:shadow-md transition-all active:scale-95">
            <HelpCircle className="w-5 h-5" />
            Falar com Suporte
          </button>
          <button className="flex items-center justify-center gap-2 px-8 py-3 bg-white text-primary border-2 border-primary font-bold rounded-lg shadow-sm hover:shadow-md transition-all active:scale-95">
            <PlusCircle className="w-5 h-5" />
            Sugerir Conteúdo
          </button>
        </div>
      </div>
    </div>
  );
}
