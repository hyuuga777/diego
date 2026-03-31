import { adminStats } from "../../data/mockData";
import {
  FileText,
  Eye,
  Users,
  Folder,
  TrendingUp,
  ArrowUpRight,
  Activity,
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      label: "Total de Artigos",
      value: adminStats.totalPosts,
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-100",
      trend: "+12%",
    },
    {
      label: "Visualizações",
      value: adminStats.totalViews.toLocaleString(),
      icon: Eye,
      color: "text-green-600",
      bg: "bg-green-100",
      trend: "+5.4%",
    },
    {
      label: "Usuários Ativos",
      value: adminStats.activeUsers,
      icon: Users,
      color: "text-purple-600",
      bg: "bg-purple-100",
      trend: "+2.1%",
    },
    {
      label: "Categorias",
      value: adminStats.categoriesCount,
      icon: Folder,
      color: "text-orange-600",
      bg: "bg-orange-100",
      trend: "0%",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-headline font-extrabold text-slate-900 tracking-tight">
            Visão Geral
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Acompanhe o desempenho da sua base de conhecimento.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm">
          <Activity className="w-4 h-4 text-green-500" />
          <span className="text-sm font-bold text-slate-700">
            Sistema Online
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}
              >
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                <ArrowUpRight className="w-3 h-3" />
                {stat.trend}
              </div>
            </div>
            <h3 className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">
              {stat.label}
            </h3>
            <p className="text-3xl font-headline font-black text-slate-900">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-headline font-bold text-slate-900">
              Atividade Recente
            </h2>
            <button className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
              Ver tudo
            </button>
          </div>
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-start gap-4 pb-6 border-b border-slate-100 last:border-0 last:pb-0"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-900 font-medium">
                    <span className="font-bold">João Silva</span> atualizou o
                    artigo{" "}
                    <span className="font-bold text-blue-600">
                      "Script de Fechamento"
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Há 2 horas</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Articles */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-headline font-bold text-slate-900">
              Artigos Populares
            </h2>
            <TrendingUp className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {[
              { title: "Como agir quando a ligação cai", views: 1200 },
              { title: "Pitch de retomada", views: 850 },
              { title: "Configurações de rede", views: 560 },
            ].map((article, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="text-sm font-black text-slate-300 w-4">
                    {i + 1}
                  </span>
                  <p className="text-sm font-medium text-slate-700 truncate">
                    {article.title}
                  </p>
                </div>
                <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                  {article.views}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
