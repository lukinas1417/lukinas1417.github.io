// Troca de idioma (inglês por padrão). O HTML já traz o inglês, então a página funciona sem JavaScript e é o que
// buscadores e plataformas leem; aqui fica o português, e o inglês é guardado a partir do próprio HTML.

const PT = {
  'bar.label': "Portfólio · 2026",
  'hero.role': "Desenvolvedor Full Stack · Automação de processos · Integrações",
  'hero.lead': "Transformo rotinas manuais em software confiável: sistemas web, aplicativos e integrações com os equipamentos e serviços que a operação já usa, do levantamento à produção.",
  'hero.meta': "Rio Grande do Sul, Brasil · Disponível para projetos e trabalho remoto",
  'cv.label': "Currículo (PDF)",
  'radar.kind': "Em destaque · projeto público · código aberto",
  'radar.live': "Ver ao vivo",
  'radar.code': "Código",
  'radar.arch': "Arquitetura e decisões",
  'radar.desc': "Os dados públicos de tempo e hidrologia do Brasil estão espalhados em portais difíceis de ler. O Radar reúne as fontes oficiais (CEMADEN, Defesa Civil RS, ANA) e um modelo de previsão em um mapa ao vivo do estado do Rio Grande do Sul, com os 497 municípios. Mostra o que está acontecendo agora (chuva acumulada, nível dos rios) e o que deve vir (previsão de chuva para as próximas 6 e 24 horas), junto com a suscetibilidade do terreno a inundações e deslizamentos (movimento de massa) nos municípios em que o Serviço Geológico publicou cartas. Onde não há pluviômetro, uma estimativa por modelo cobre a lacuna e aparece identificada como estimativa; o que falta de dado aparece como falta, nunca como “sem chuva”.",
  'rj.kind': "Em destaque · meu próprio produto · em produção",
  'rj.h': "Rejoga, um marketplace de boardgames",
  'rj.desc': "Sou dono e desenvolvedor da Rejoga, um marketplace onde jogadores no Brasil compram e vendem jogos de tabuleiro e organizam suas coleções. O código é privado.",
  'rj.open': "Abrir a Rejoga",
  'rj.alt1': "Página de boas-vindas da Rejoga com três caminhos: comprar, vender ou organizar a coleção",
  'rj.problem.t': "O problema",
  'rj.problem.d': "Jogos de tabuleiro usados passam de mão em mão entre desconhecidos. Quem compra precisa saber que o dinheiro está seguro até a caixa chegar como anunciada, e quem vende precisa saber que vai receber e como enviar.",
  'rj.built.t': "O que construí",
  'rj.built.d': "Um marketplace com catálogo de jogos e coleção pessoal, anúncios, carrinho e pagamento, Pix e cartão, cotação e rastreio de frete, mensagens do pedido, avaliações, suporte, mediação e painel administrativo.",
  'rj.trust.t': "Confiança no fluxo",
  'rj.trust.d': "O pagamento fica retido e o vendedor só recebe depois da entrega confirmada. O comprador tem 48 horas para avisar se o item for diferente do anunciado, e disputas vão para mediação.",
  'rj.data.t': "Integridade dos dados",
  'rj.data.d': "O pedido guarda a própria cópia do preço e do frete, então uma mudança de preço não reescreve uma venda passada. Um carrinho é um único pagamento dividido em pedidos separados. Cada evento do pedido envia o e-mail uma única vez. Os dados bancários são criptografados e só o servidor tem acesso.",
  'rj.welcome.t': "Visitantes novos",
  'rj.welcome.d': "Quem chegava por um link não sabia o que era o site nem por onde começar. Uma página de boas-vindas agora pergunta o que a pessoa veio fazer (comprar, vender ou organizar a coleção), mostra como funciona e leva quem vende ao cadastro, com o caminho de volta para o formulário de anúncio.",
  'rj.alt2': "Mercado com filtros e jogos usados à venda",
  'rj.cap2': "Mercado: filtros por localização, estado e preço",
  'rj.alt3': "Catálogo de jogos com botões para marcar o que se tem, jogou ou quer",
  'rj.cap3': "Catálogo: ofertas e coleção pessoal",
  'sec.others': "Outros projetos",
  's.rest': "APIs REST",
  'o.rejoga.visit': "Visitar rejoga.com.br",
  'o.lp.t': "Landing page de produto animada",
  'o.lp.tag': "demonstração · produto fictício",
  'o.lp.d': "Página de vendas construída em torno de uma ação: reservar o produto sem pagamento. Apresenta o problema com uma comparação arrastável, acompanha o produto ao longo do dia conforme a rolagem, abre a peça em partes, deixa o visitante controlar a luz, compara as opções e oferece três conjuntos, com a economia e o custo por dia calculados a partir do catálogo. O conjunto e o acabamento escolhidos seguem até o formulário. A API salva cada contato antes de enviar o e-mail, filtra spam e grava envios repetidos uma única vez. Não há avaliações inventadas nem urgência falsa. O produto é fictício, e a demonstração online é só o front-end e não envia nada.",
  'o.lp.cap2': "A rolagem abre o produto em partes",
  'o.lp.cap3': "A oferta acompanha o conjunto e o acabamento",
  'o.lp.alt2': "A luminária aberta em partes, cada uma com uma explicação curta",
  'o.lp.alt3': "Oferta com três conjuntos, acabamentos e preço",
  'o.lp.visit': "Abrir a demonstração",
  'o.lp.code': "Código",
  'o.lp.open': "Abrir a demonstração da landing page",
  'o.lp.img_alt': "Página de vendas escura com um título grande ao lado de uma luminária acesa",
  'o.ind.t': "Sistemas para o setor industrial",
  'o.ind.tag': "código privado",
  'o.ind.d': "Sistemas sob medida para a operação de uma indústria: automação de processos, rastreabilidade com QR Code, integração entre sistemas web, leitores e impressoras de etiquetas, e aplicativos móveis para rotinas operacionais.",
  's.hw': "Integrações com hardware",
  'sec.exp': "Experiência",
  'exp1.when': "2022 – 2026",
  'exp1.role': "Técnico de Sistemas Sênior",
  'exp1.company': "· Setor industrial",
  'exp1.desc': "Soluções sob medida para setores específicos: automação de processos, integração de sistemas e manutenção de sistemas críticos usados diariamente.",
  'exp2.when': "Em produção",
  'exp2.role': "Dono e desenvolvedor Full Stack",
  'exp2.desc': "Desenvolvimento e evolução de um marketplace de boardgames: front-end em React e Tailwind CSS, back-end em Node.js com APIs REST, e pagamentos e logística integrados.",
  'sec.stack': "Stack",
  'stack.lang': "Linguagens",
  'stack.front': "Front-end e mobile",
  'stack.back': "Back-end",
  'stack.infra': "Dados e infraestrutura",
  'footer.text': "Feito à mão, com HTML, CSS e JavaScript, sem frameworks.",
  'nav.top': "Início",
  'nav.radar': "Radar",
  'nav.projects': "Projetos",
  'nav.exp': "Experiência",
  'nav.stack': "Stack",
  'who.alt': "Retrato de Lucas de Mélo Berra",
  'radar.open': "Abrir o Radar de Chuva RS",
  'radar.img_alt': "Mapa do Rio Grande do Sul com a chuva por município e contornos luminosos nos rios em risco",
  'nav.label': "Seções da página",
  'radar.h': "Radar de Chuva RS"
};

const TITULO = {
  pt: 'Lucas de Mélo Berra · Desenvolvedor Full Stack',
  en: 'Lucas de Mélo Berra · Full Stack Developer',
};
const DESCRICAO = {
  pt: 'Portfólio de Lucas de Mélo Berra, desenvolvedor Full Stack que transforma rotinas manuais em software confiável: sistemas web, aplicativos e integrações.',
  en: 'Portfolio of Lucas de Mélo Berra, Full Stack developer who turns manual routines into dependable software: web systems, mobile apps and integrations.',
};

// O currículo muda junto com o idioma: em português só o PDF em português, em inglês só o em inglês.
const CURRICULO = {
  pt: 'assets/curriculo-lucas-berra-pt.pdf',
  en: 'assets/resume-lucas-berra-en.pdf',
};

// Guarda o inglês que já está no HTML, para poder voltar a ele.
const EN = {};
document.querySelectorAll('[data-i18n]').forEach((el) => {
  EN[el.dataset.i18n] ??= el.textContent;
});

// "alt:who.alt;aria-label:radar.open" -> [["alt","who.alt"], ["aria-label","radar.open"]]
const pares = (el) => el.dataset.i18nAttr.split(';').map((p) => p.split(':'));
const ATRIBUTOS_EN = new Map();
document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
  ATRIBUTOS_EN.set(el, Object.fromEntries(pares(el).map(([attr]) => [attr, el.getAttribute(attr)])));
});

const CHAVE = 'portfolio-idioma';
const lembrar = (lang) => {
  try { localStorage.setItem(CHAVE, lang); } catch { /* navegação privada */ }
};
const lembrado = () => {
  try { return localStorage.getItem(CHAVE); } catch { return null; }
};

function aplicar(lang) {
  const en = lang === 'en';
  document.documentElement.lang = en ? 'en' : 'pt-BR';
  document.title = TITULO[lang];
  document.querySelector('meta[name="description"]').setAttribute('content', DESCRICAO[lang]);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const chave = el.dataset.i18n;
    el.textContent = (en ? EN[chave] : PT[chave]) ?? EN[chave];
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    for (const [attr, chave] of pares(el)) {
      el.setAttribute(attr, (en ? undefined : PT[chave]) ?? ATRIBUTOS_EN.get(el)[attr]);
    }
  });
  document.getElementById('cv').setAttribute('href', CURRICULO[lang]);
  document.querySelectorAll('.idioma button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
}

document.querySelector('.idioma').addEventListener('click', (ev) => {
  const botao = ev.target.closest('button[data-lang]');
  if (!botao) return;
  aplicar(botao.dataset.lang);
  lembrar(botao.dataset.lang);
});

// ---------- menu flutuante: mostra em que seção a pessoa está e leva a qualquer uma ----------
const trilha = document.querySelector('.trilha');
const itens = [...trilha.querySelectorAll('a')];
const secoes = itens.map((a) => document.querySelector(a.getAttribute('href')));
let agendado = false;

function atualizarTrilha() {
  agendado = false;
  // só aparece depois que a pessoa começa a rolar, para não poluir a primeira tela
  trilha.classList.toggle('visivel', scrollY > 240);
  const referencia = innerHeight * 0.4;
  let atual = 0;
  secoes.forEach((secao, i) => {
    if (secao.getBoundingClientRect().top <= referencia) atual = i;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) atual = secoes.length - 1;
  itens.forEach((a, i) => (i === atual ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
}
addEventListener(
  'scroll',
  () => {
    if (!agendado) {
      agendado = true;
      requestAnimationFrame(atualizarTrilha);
    }
  },
  { passive: true },
);
addEventListener('resize', atualizarTrilha);
atualizarTrilha();

// Inglês por padrão; ?lang=pt compartilha a versão em português; a escolha do visitante é lembrada.
const pedido = new URLSearchParams(location.search).get('lang');
const inicial = ['pt', 'en'].includes(pedido) ? pedido : lembrado();
if (inicial === 'pt') aplicar('pt');
