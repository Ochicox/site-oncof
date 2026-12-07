// ============================================================
// CMS LOCAL — todo o conteúdo do site fica neste arquivo.
// Altere textos, links e imagens aqui, sem mexer nos componentes.
// ============================================================

// Prefixa o caminho das imagens com o basePath do GitHub Pages (não altere)
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${base}${path}`;

// [EDITÁVEL] Dados gerais / SEO
export const site = {
  name: "OncoForma",
  title: "OncoForma | Formação Multiprofissional em Oncologia",
  description: "Cursos online especializados para capacitar estudantes e profissionais da área da saúde.",
  logo: asset("/images/logo.png"), // [EDITÁVEL] troque o arquivo em /public/images/logo.png
};

// [EDITÁVEL] Menu de navegação (label = texto, href = âncora ou link)
export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Cursos", href: "#cursos" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Certificado", href: "#certificado" },
  { label: "Contato", href: "#contato" },
  { label: "Programa NavegaMAMA", href: "#navegamama" },
];

// [EDITÁVEL] Redes sociais (troque os "#" pelos links reais)
export const social = [
  { name: "Instagram", href: "#" },
  { name: "YouTube", href: "#" },
  { name: "Facebook", href: "#" },
  { name: "WhatsApp", href: "#" }, // ex.: https://wa.me/55DDDNUMERO
];

// [EDITÁVEL] Textos e botão da Hero
export const hero = {
  title: "Educação que gera atitude. Atitude que cria novos caminhos.",
  text: "Cursos Online especializados para capacitar estudantes e profissionais a atuar com excelência e transformar realidades na área da saúde.",
  cta: { label: "Ver todos os cursos", href: "#cursos" },
};

// [EDITÁVEL] Diferenciais (3 itens abaixo da Hero) — icon: "award" | "clock" | "device"
export const features = [
  { icon: "award", title: "Certificação", text: "Certificados Válidos em Todo o Brasil" },
  { icon: "clock", title: "Sem horários", text: "Aulas Disponíveis 24 Horas por Dia" },
  { icon: "device", title: "Responsivo", text: "Assista as Aulas do Computador, Celular ou Tablete" },
] as const;

// [EDITÁVEL] Selo exibido nos cards (faixa verde das imagens)
export const cardSeal = { issue: "Emissão de certificado", access: "Tempo de acesso: 12 meses" };

// [EDITÁVEL] Lista de cursos — adicione ou remova itens (imagem em /public/images/cursos)
export const courses = [
  { title: "Projeto NavegaMAMA", image: asset("/images/cursos/navegamama.png"), href: "#" },
  { title: "SUS na Prática", image: asset("/images/cursos/sus-na-pratica.png"), href: "#" },
  { title: "Cultura de Segurança na Radiologia Diagnóstica", image: asset("/images/cursos/radiologia.png"), href: "#" },
  { title: "Ser Preceptor na Saúde", image: asset("/images/cursos/preceptor.png"), href: "#" },
  { title: "Oncologia Multiprofissional", image: asset("/images/cursos/oncologia.png"), href: "#" },
  { title: "Saúde do Homem", image: asset("/images/cursos/saude-homem.png"), href: "#" },
  { title: "A Jornada do Cuidar", image: asset("/images/cursos/jornada-cuidar.png"), href: "#" },
];

// [EDITÁVEL] Lista de e-books — adicione ou remova itens
export const ebooks = [
  { title: "Amor de Mama: Rastrear para Curar", image: asset("/images/cursos/ebook-amor-de-mama.png"), href: "#" },
];

// [EDITÁVEL] Seção "Sobre Nós" (texto provisório — substitua pelo texto oficial)
export const about = {
  title: "Formação multiprofissional em oncologia",
  paragraphs: [
    "A OncoForma reúne cursos online para estudantes e profissionais que querem atuar com excelência na área da saúde.",
    "Nossas trilhas abordam o cuidado oncológico, a segurança do paciente, o SUS e a formação de preceptores, com aulas disponíveis a qualquer hora.",
  ],
};

// [EDITÁVEL] Seção de certificado
export const certificate = {
  title: "Certificados válidos em todo o Brasil",
  text: "Ao concluir o curso, você recebe seu certificado e mantém o acesso ao conteúdo por 12 meses.",
  cta: { label: "Ver todos os cursos", href: "#cursos" },
};

// [EDITÁVEL] Contato (rodapé)
export const contact = { whatsapp: "#", whatsappLabel: "Fale conosco no WhatsApp", email: "contato@oncoforma.com.br" };
