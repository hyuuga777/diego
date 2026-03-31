import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Eye,
  Share2,
  ThumbsUp,
  BookmarkPlus,
  MessageSquare,
  PlayCircle,
  FileText,
  ChevronRight,
} from "lucide-react";
import { articles } from "../data/mockData";

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const article = articles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface">
        <h1 className="text-4xl font-headline font-black text-primary mb-4">
          Artigo não encontrado
        </h1>
        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 hover:underline flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar
        </button>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen pb-24">
      {/* Header / Hero */}
      <div className="bg-surface-container-lowest border-b border-surface-container-high pt-8 pb-12 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-tertiary hover:text-primary transition-colors mb-8 text-sm font-bold uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para resultados
          </button>

          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[10px] font-black uppercase tracking-widest">
              {article.category}
            </span>
            <span className="text-outline/40">•</span>
            <span className="text-tertiary text-xs font-semibold flex items-center gap-1">
              <Clock className="w-3 h-3" /> 5 min de leitura
            </span>
            <span className="text-outline/40">•</span>
            <span className="text-tertiary text-xs font-semibold flex items-center gap-1">
              <Eye className="w-3 h-3" /> {article.views} views
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-headline font-extrabold text-on-surface leading-tight mb-6 tracking-tight">
            {article.title}
          </h1>

          <p className="text-xl text-on-surface-variant leading-relaxed mb-8">
            {article.shortDescription}
          </p>

          <div className="flex items-center justify-between py-6 border-t border-surface-container-low">
            <div className="flex items-center gap-4">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="Author"
                className="w-12 h-12 rounded-full border-2 border-primary-fixed"
              />
              <div>
                <p className="font-bold text-on-surface text-sm">João Silva</p>
                <p className="text-xs text-tertiary">
                  Especialista em Vendas • Atualizado há 2 dias
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2.5 rounded-full bg-surface-container-low text-tertiary hover:bg-primary hover:text-white transition-all shadow-sm">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-2.5 rounded-full bg-surface-container-low text-tertiary hover:bg-primary hover:text-white transition-all shadow-sm">
                <BookmarkPlus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 py-12">
        {article.videoUrl && (
          <div className="mb-12 rounded-2xl overflow-hidden shadow-lg bg-black aspect-video relative group cursor-pointer">
            <img
              src={article.thumbnailUrl}
              alt="Video Thumbnail"
              className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-primary/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                <PlayCircle className="text-white w-10 h-10 fill-current ml-1" />
              </div>
            </div>
          </div>
        )}

        <div className="prose prose-lg prose-slate max-w-none font-body text-on-surface-variant leading-relaxed">
          <p className="text-xl leading-relaxed mb-8">{article.fullContent}</p>

          <h2 className="text-2xl font-headline font-bold text-on-surface mt-12 mb-6">
            Passo a Passo
          </h2>
          <ol className="space-y-4 list-decimal list-inside marker:text-primary marker:font-bold">
            <li className="pl-2">
              Mantenha a calma e não demonstre frustração.
            </li>
            <li className="pl-2">
              Envie uma mensagem rápida no WhatsApp para manter o contato.
            </li>
            <li className="pl-2">Tente ligar novamente após 1 minuto.</li>
            <li className="pl-2">
              Se não atender, envie um áudio curto e objetivo.
            </li>
          </ol>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl my-10">
            <h4 className="flex items-center gap-2 font-bold text-blue-900 mb-2">
              <FileText className="w-5 h-5" /> Dica do Especialista
            </h4>
            <p className="text-blue-800 m-0">
              Sempre tenha um script de contingência anotado perto de você. A
              agilidade na retomada é o que salva a venda.
            </p>
          </div>

          <h2 className="text-2xl font-headline font-bold text-on-surface mt-12 mb-6">
            Tags Relacionadas
          </h2>
          <div className="flex flex-wrap gap-2 mb-12">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 bg-surface-container-low text-tertiary text-sm font-bold rounded-full hover:bg-surface-container-high cursor-pointer transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Feedback Section */}
        <div className="mt-16 pt-12 border-t border-surface-container-high text-center">
          <h3 className="text-2xl font-headline font-bold text-on-surface mb-6">
            Esse artigo foi útil?
          </h3>
          <div className="flex justify-center gap-4">
            <button className="flex items-center gap-2 px-8 py-3 bg-surface-container-lowest border-2 border-surface-container-high rounded-xl hover:border-primary hover:text-primary transition-all font-bold text-tertiary group">
              <ThumbsUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              Sim, ajudou muito
            </button>
            <button className="flex items-center gap-2 px-8 py-3 bg-surface-container-lowest border-2 border-surface-container-high rounded-xl hover:border-error hover:text-error transition-all font-bold text-tertiary group">
              <ThumbsUp className="w-5 h-5 rotate-180 group-hover:translate-y-1 transition-transform" />
              Não resolveu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
