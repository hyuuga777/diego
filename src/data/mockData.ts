import { Article, Category, AdminStats } from "../types";

export const categories: Category[] = [
  { id: "1", name: "Ligações", icon: "Phone" },
  { id: "2", name: "Leads", icon: "Users" },
  { id: "3", name: "Áudio", icon: "AudioLines" },
  { id: "4", name: "WhatsApp", icon: "MessageCircle" },
  { id: "5", name: "Configurações", icon: "Settings" },
];

export const articles: Article[] = [
  {
    id: "1",
    title: "Como agir quando a ligação cai no meio do fechamento",
    shortDescription:
      "Aprenda o protocolo imediato para retomar o contato sem perder o timing da venda e como transformar esse erro técnico em uma oportunidade de rapport.",
    fullContent:
      'Quando a ligação cai durante o fechamento, o cliente pode esfriar. O primeiro passo é enviar uma mensagem no WhatsApp imediatamente: "Oi [Nome], nossa ligação caiu! Já estou te retornando." Isso mostra agilidade. Em seguida, ligue novamente. Se ele não atender, envie um áudio curto reforçando o último ponto que concordaram antes da queda.',
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
    category: "Ligações",
    tags: ["vendas", "erro", "fechamento"],
    createdAt: "2023-10-12T10:00:00Z",
    updatedAt: "2023-10-12T10:00:00Z",
    views: 1200,
  },
  {
    id: "2",
    title: "Configurações de rede para evitar quedas de sinal",
    shortDescription:
      "Guia completo de otimização de banda para o sistema Multi Vendas 360º, garantindo estabilidade total em chamadas VoIP.",
    fullContent:
      "Para garantir a estabilidade do VoIP, certifique-se de que sua rede não está sofrendo com gargalos de upload. Recomendamos uma conexão cabeada (Ethernet) em vez de Wi-Fi. Configure o QoS (Quality of Service) no seu roteador para priorizar o tráfego de voz.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
    category: "Configurações",
    tags: ["infra", "conexão"],
    createdAt: "2023-10-05T14:30:00Z",
    updatedAt: "2023-10-08T09:15:00Z",
    views: 850,
  },
  {
    id: "3",
    title: "Pitch de retomada após erro de sistema",
    shortDescription:
      "Script curto e matador para quando a ligação cai e o cliente atende novamente. Foco em empatia e agilidade.",
    fullContent:
      'Script: "Oi [Nome], me desculpe, nosso sistema teve uma pequena instabilidade e a ligação caiu. Mas como eu estava dizendo sobre o benefício X..." Vá direto ao ponto, não peça muitas desculpas para não demonstrar insegurança no sistema.',
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    category: "Ligações",
    tags: ["script", "pitch"],
    createdAt: "2023-09-20T11:00:00Z",
    updatedAt: "2023-09-21T10:00:00Z",
    views: 2100,
  },
  {
    id: "4",
    title: "Manual de Boas Práticas: CRM 360º",
    shortDescription:
      "Aprenda a cadastrar leads corretamente para evitar duplicidade e otimizar o funil.",
    fullContent:
      'Sempre pesquise pelo CPF ou telefone antes de criar um novo lead. O CRM 360º possui um sistema de merge automático, mas a prevenção é a melhor prática. Preencha todos os campos obrigatórios na aba "Qualificação".',
    thumbnailUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800",
    category: "Leads",
    tags: ["crm", "cadastro"],
    createdAt: "2023-10-01T08:00:00Z",
    updatedAt: "2023-10-01T08:00:00Z",
    views: 340,
  },
  {
    id: "5",
    title: "Integração WhatsApp Business API",
    shortDescription:
      "Vídeo aula completa sobre como utilizar os novos recursos de automação de mensagens.",
    fullContent:
      "A API oficial permite o envio de templates aprovados. Para criar um template, acesse Configurações > WhatsApp > Templates. Lembre-se que mensagens fora da janela de 24h são cobradas.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
    category: "WhatsApp",
    tags: ["api", "automação"],
    createdAt: "2023-10-15T16:20:00Z",
    updatedAt: "2023-10-15T16:20:00Z",
    views: 560,
  },
];

export const adminStats: AdminStats = {
  totalPosts: 156,
  totalViews: 45230,
  activeUsers: 84,
  categoriesCount: 5,
};
