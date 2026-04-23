import { useState } from "react";
import {
  Mail, ExternalLink, Code2, Database, Zap,
  ArrowRight, Menu, X, GraduationCap, ChevronRight,
  Copy, Check, Server, Layers, Shield
} from "lucide-react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const EMAIL = "elaboreregistratech@gmail.com";

const PROJECTS = [
  {
    id: 1,
    category: "Back-end · API REST",
    title: "Cartório Workflow API",
    short:
      "API REST modular para gestão de protocolos, workflows e rastreabilidade documental em ambientes cartorários e document-driven.",
    problem:
      "Cartórios e operações com alto volume documental carecem de sistemas que modelem e rastreiem fluxos operacionais com segurança, auditabilidade e rastreabilidade ponta a ponta.",
    solution:
      "API REST com arquitetura modular, autenticação JWT, controle granular de etapas por protocolo, trilha de auditoria completa e modelagem de workflows adaptada a contextos cartorários e documentais críticos.",
    impact:
      "Redução de retrabalho operacional, rastreabilidade end-to-end de documentos e estrutura escalável pronta para integração com front-ends e sistemas externos.",
    tags: ["Node.js", "NestJS", "TypeScript", "PostgreSQL", "JWT", "Docker"],
    features: [
      "Auth JWT com roles e permissões granulares",
      "Modelagem modular de workflows por tipo de ato",
      "Rastreabilidade completa de etapas e documentos",
      "Endpoints versionados e documentados (Swagger)",
      "Containerização com Docker para deploy consistente",
    ],
  },
  {
    id: 2,
    category: "Full Stack · Legal Tech",
    title: "Document Validator System",
    short:
      "Sistema full stack de validação documental com motor de regras de negócio configuráveis, trilha de auditoria e painel de controle operacional.",
    problem:
      "Backoffices documentais e ambientes regulados enfrentam alto volume de inconsistências por ausência de validação padronizada e rastreabilidade dos processos.",
    solution:
      "Sistema full stack com motor de regras configuráveis por template, trilha de auditoria imutável por documento, painel de controle React para operadores e integração via API REST.",
    impact:
      "Padronização de fluxos documentais, redução de inconsistências, ganho de eficiência operacional e conformidade em ambientes críticos de legal tech e cartórios.",
    tags: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Tailwind CSS"],
    features: [
      "Motor de regras de negócio configurável por template",
      "Trilha de auditoria imutável por documento",
      "Interface React para operadores e gestores",
      "Status operacional em tempo real por fluxo",
      "Integração via API REST com sistemas externos",
    ],
  },
  {
    id: 3,
    category: "Full Stack · Dashboard",
    title: "Cartório Dashboard",
    short:
      "Dashboard gerencial com KPIs em tempo real, controle de SLA e monitoramento de produtividade em fluxos documentais de alto volume.",
    problem:
      "Gestores de ambientes com alto volume documental não têm visibilidade em tempo real sobre produtividade, gargalos, cumprimento de SLA e indicadores operacionais críticos.",
    solution:
      "Dashboard operacional com KPIs gerenciais, monitoramento de produtividade por operador, controle de SLA por tipo de fluxo, pendências por etapa e integração com API back-end.",
    impact:
      "Tomada de decisão baseada em dados, redução de gargalos e controle de qualidade com transparência operacional plena para gestores de alto volume documental.",
    tags: ["React", "TypeScript", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    features: [
      "KPIs e métricas operacionais em tempo real",
      "Controle de SLA por tipo de fluxo e operador",
      "Gráficos de produtividade e volume diário",
      "Filtros avançados e relatórios exportáveis",
      "Design responsivo otimizado para gestores",
    ],
  },
  {
    id: 4,
    category: "Front-end · Branding",
    title: "Portfólio Profissional",
    short:
      "Website profissional desenvolvido para posicionamento técnico estratégico no mercado de tecnologia.",
    problem:
      "Portfólios genéricos não transmitem diferencial competitivo nem posicionam o perfil de forma estratégica para recrutadores, tech leads e gestores de tecnologia.",
    solution:
      "Website em React/TypeScript com foco em posicionamento de carreira, destacando stack técnica, projetos com contexto de negócio, diferenciais competitivos e narrativa profissional forte.",
    impact:
      "Posicionamento estratégico no mercado tech, aumento de visibilidade e credibilidade para vagas de full stack, back-end e sistemas internos.",
    tags: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"],
    features: [
      "Design premium dark theme com identidade visual forte",
      "Narrativa profissional estratégica orientada à empregabilidade",
      "Seções de projeto com problema, solução e impacto de negócio",
      "Otimizado para recrutadores e ATS",
      "Performance, acessibilidade e responsividade",
    ],
  },
];

const STACK = [
  {
    group: "Front-end",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML · CSS"],
  },
  {
    group: "Back-end",
    items: ["Node.js", "NestJS", "Express", "Python", "FastAPI"],
  },
  {
    group: "Banco de Dados",
    items: ["PostgreSQL", "MySQL", "SQL Server", "Modelagem de Dados", "SQL"],
  },
  {
    group: "Ferramentas & DevOps",
    items: ["Git · GitHub", "Docker", "JWT", "REST APIs", "Automação", "Integrações"],
  },
];

const DIFFS = [
  {
    Icon: Shield,
    title: "Domínio de Ambientes Regulados",
    text: "Compreendo profundamente a lógica de operações document-driven, fluxos jurídico-documentais, compliance e as exigências de rastreabilidade em ambientes cartorários e legais. Isso me permite construir sistemas que realmente funcionam na operação.",
  },
  {
    Icon: Zap,
    title: "Automação de Processos Complexos",
    text: "Traduzo fluxos operacionais complexos em código. Minha experiência prática com gestão de processos, controle de etapas e rastreabilidade me permite modelar automações que refletem a realidade da operação — não apenas o que está no papel.",
  },
  {
    Icon: Server,
    title: "Back-end Sólido com Visão de Produto",
    text: "Construo APIs robustas, seguras e escaláveis com NestJS, Node.js e Python/FastAPI, com foco em arquitetura, autenticação, integração entre sistemas e consistência de dados. Penso em APIs como contratos de negócio, não só como endpoints.",
  },
  {
    Icon: Layers,
    title: "Full Stack com Contexto de Negócio",
    text: "Não desenvolvo funcionalidades isoladas. Entendo o problema de negócio, modelo a solução e entrego da API ao dashboard. Minha formação multidisciplinar me permite comunicar com times jurídicos, operacionais e de tecnologia com a mesma fluência.",
  },
  {
    Icon: Code2,
    title: "Legal Tech como Diferencial de Nicho",
    text: "Ciência da Computação + Direito + experiência operacional em cartórios e regularização imobiliária: uma combinação rara no mercado. Entrego soluções para legal tech, gestão documental e automação jurídica com autoridade técnica e de domínio.",
  },
  {
    Icon: Database,
    title: "Rastreabilidade e Dados Operacionais",
    text: "Modelagem de banco de dados, trilhas de auditoria, dashboards com KPIs e sistemas de status operacional fazem parte do meu repertório. Construo com foco em integridade dos dados, relatórios e visibilidade gerencial — não só em funcionalidade básica.",
  },
];

const EDUCATION = [
  {
    degree: "Bacharelado em Ciência da Computação",
    institution: "UNOPAR",
    type: "Tecnologia",
  },
  {
    degree: "Bacharelado em Direito",
    institution: "UFPI",
    type: "Legal & Compliance",
  },
  {
    degree: "Tecnólogo em Serviços Jurídicos e Cartorários",
    institution: "UNOPAR",
    type: "Especialização",
  },
];

// ─── CSS ──────────────────────────────────────────────────────────────────────

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    background: #05050E;
    color: #E0E0F0;
    font-family: 'DM Sans', sans-serif;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }
  a { text-decoration: none; color: inherit; }

  .f-syne { font-family: 'Syne', sans-serif !important; }
  .f-mono { font-family: 'JetBrains Mono', monospace !important; }

  .grad {
    background: linear-gradient(130deg, #22D3EE 0%, #818CF8 55%, #C084FC 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .grad-c {
    background: linear-gradient(90deg, #22D3EE, #38BDF8);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }

  .sec-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.68rem; letter-spacing: 0.2em;
    color: #22D3EE; text-transform: uppercase;
    display: flex; align-items: center; gap: 10px;
    margin-bottom: 14px;
  }
  .sec-label::before {
    content: ''; display: inline-block;
    width: 24px; height: 1px; background: #22D3EE;
  }

  .tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.66rem;
    padding: 4px 10px;
    border-radius: 3px;
    background: rgba(34,211,238,0.07);
    border: 1px solid rgba(34,211,238,0.18);
    color: #67E8F9;
    letter-spacing: 0.02em;
    white-space: nowrap;
  }

  .btn-p {
    font-family: 'Syne', sans-serif;
    font-weight: 700; font-size: 0.84rem;
    letter-spacing: 0.04em;
    background: linear-gradient(130deg, #22D3EE, #818CF8);
    color: #05050E;
    padding: 12px 26px; border-radius: 4px; border: none;
    cursor: pointer; display: inline-flex; align-items: center; gap: 8px;
    transition: all 0.25s;
    text-decoration: none;
  }
  .btn-p:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(34,211,238,0.28); }

  .btn-g {
    font-family: 'Syne', sans-serif;
    font-weight: 600; font-size: 0.84rem;
    letter-spacing: 0.04em;
    background: transparent;
    color: #B0B0C8;
    padding: 11px 26px; border-radius: 4px;
    border: 1px solid rgba(255,255,255,0.1);
    cursor: pointer; display: inline-flex; align-items: center; gap: 8px;
    transition: all 0.25s;
    text-decoration: none;
  }
  .btn-g:hover { border-color: rgba(34,211,238,0.35); color: #22D3EE; }

  .card {
    background: rgba(10,10,22,0.92);
    border: 1px solid rgba(255,255,255,0.058);
    border-radius: 8px;
    transition: border-color 0.3s, box-shadow 0.3s;
  }
  .card:hover { border-color: rgba(34,211,238,0.2); }

  .skill-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.74rem; color: #9090B8;
    padding: 7px 13px;
    background: rgba(255,255,255,0.025);
    border: 1px solid rgba(255,255,255,0.055);
    border-radius: 3px;
    transition: all 0.2s;
    cursor: default;
  }
  .skill-tag:hover {
    background: rgba(34,211,238,0.06);
    border-color: rgba(34,211,238,0.22);
    color: #67E8F9;
  }

  .hero-dots {
    background-image: radial-gradient(circle, rgba(34,211,238,0.065) 1px, transparent 1px);
    background-size: 38px 38px;
  }

  .diff-card {
    background: rgba(10,10,22,0.92);
    border: 1px solid rgba(255,255,255,0.055);
    border-radius: 8px; padding: 28px;
    position: relative; overflow: hidden;
    transition: all 0.3s;
  }
  .diff-card::before {
    content: ''; position: absolute;
    top: 0; left: 0; width: 2px; height: 100%;
    background: linear-gradient(180deg, #22D3EE, #818CF8);
    opacity: 0.7;
  }
  .diff-card:hover { border-color: rgba(34,211,238,0.22); transform: translateX(3px); }

  .contact-row {
    display: flex; align-items: center; gap: 14px;
    padding: 17px 22px;
    background: rgba(10,10,22,0.8);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 6px; color: #B0B0C8;
    text-decoration: none;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.88rem;
    transition: all 0.25s;
  }
  .contact-row:hover {
    border-color: rgba(34,211,238,0.28);
    color: #22D3EE;
    background: rgba(34,211,238,0.03);
  }

  .nav-bar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    background: rgba(5,5,14,0.92);
    border-bottom: 1px solid rgba(255,255,255,0.055);
    backdrop-filter: blur(18px);
  }

  .sec-div {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(34,211,238,0.18), transparent);
    border: none; margin: 0;
  }

  .proj-body {
    overflow: hidden;
    max-height: 0;
    transition: max-height 0.45s cubic-bezier(0.4,0,0.2,1);
  }
  .proj-body.open { max-height: 700px; }

  .bullet {
    display: flex; gap: 10px; align-items: flex-start;
    margin-bottom: 7px;
  }
  .bullet-arrow { color: #22D3EE; flex-shrink: 0; line-height: 1.5; font-size: 0.9rem; }

  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(34,211,238,0.22); border-radius: 2px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fu  { animation: fadeUp 0.65s ease both; }
  .d1  { animation-delay: 0.05s; }
  .d2  { animation-delay: 0.12s; }
  .d3  { animation-delay: 0.22s; }
  .d4  { animation-delay: 0.32s; }
  .d5  { animation-delay: 0.44s; }
  .d6  { animation-delay: 0.56s; }

  @media (max-width: 760px) {
    .two-col { grid-template-columns: 1fr !important; }
    .hero-name { font-size: 2.6rem !important; }
    .hide-mob { display: none !important; }
    .show-mob { display: flex !important; }
    .stats-grid { grid-template-columns: repeat(3,1fr) !important; }
  }
`;

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const navLinks = ["Sobre", "Stack", "Projetos", "Diferenciais", "Formação", "Contato"];

  return (
    <>
      <style>{CSS}</style>

      <div style={{ background: "#05050E", minHeight: "100vh" }}>

        {/* ── NAV ─────────────────────────────────────────────────────────── */}
        <nav className="nav-bar">
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span className="f-mono" style={{ fontSize: "0.76rem", color: "#22D3EE", letterSpacing: "0.08em" }}>
              vitoria.novais<span style={{ color: "#818CF8" }}>.dev</span>
            </span>

            {/* Desktop */}
            <div className="hide-mob" style={{ display: "flex", gap: 30, alignItems: "center" }}>
              {navLinks.map((n) => (
                <button key={n} onClick={() => scrollTo(n.toLowerCase().replace("ç", "c").replace("ã", "a"))}
                  style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#808098", letterSpacing: "0.04em", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.target.style.color = "#22D3EE")}
                  onMouseLeave={(e) => (e.target.style.color = "#808098")}
                >
                  {n}
                </button>
              ))}
              <button className="btn-p" style={{ padding: "8px 18px", fontSize: "0.77rem" }} onClick={() => scrollTo("contato")}>
                Contato
              </button>
            </div>

            {/* Mobile toggle */}
            <button className="show-mob" onClick={() => setMenuOpen(!menuOpen)}
              style={{ display: "none", background: "none", border: "none", color: "#C0C0D8", cursor: "pointer" }}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Mobile menu */}
          {menuOpen && (
            <div style={{ background: "rgba(8,8,18,0.98)", borderTop: "1px solid rgba(255,255,255,0.055)", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
              {navLinks.map((n) => (
                <button key={n} onClick={() => scrollTo(n.toLowerCase().replace("ç", "c").replace("ã", "a"))}
                  style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#B0B0C8", textAlign: "left" }}>
                  {n}
                </button>
              ))}
            </div>
          )}
        </nav>

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section id="home" className="hero-dots" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 24px 70px", position: "relative", overflow: "hidden" }}>
          {/* Radial glow */}
          <div style={{ position: "absolute", top: "40%", left: "50%", transform: "translate(-50%, -50%)", width: 700, height: 500, background: "radial-gradient(ellipse, rgba(34,211,238,0.045) 0%, transparent 68%)", pointerEvents: "none" }} />

          <div style={{ maxWidth: 880, width: "100%", textAlign: "center", position: "relative" }}>

            <div className="f-mono fu d1" style={{ fontSize: "0.68rem", color: "#22D3EE", letterSpacing: "0.22em", marginBottom: 28, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
              <span style={{ width: 26, height: 1, background: "#22D3EE", display: "inline-block" }} />
              FULL STACK DEVELOPER · STRONG BACK-END
              <span style={{ width: 26, height: 1, background: "#22D3EE", display: "inline-block" }} />
            </div>

            <h1 className="f-syne hero-name fu d2" style={{ fontSize: "clamp(2.8rem, 6.5vw, 4.8rem)", fontWeight: 800, lineHeight: 1.08, marginBottom: 6, color: "#F0F0FF", letterSpacing: "-0.02em" }}>
              Vitória
            </h1>
            <h1 className="f-syne hero-name grad fu d2" style={{ fontSize: "clamp(2.8rem, 6.5vw, 4.8rem)", fontWeight: 800, lineHeight: 1.08, marginBottom: 34, letterSpacing: "-0.02em" }}>
              Novais
            </h1>

            <p className="f-mono fu d3" style={{ fontSize: "0.74rem", color: "#5858A0", marginBottom: 16, letterSpacing: "0.06em" }}>
              React · TypeScript · Node.js · NestJS · Python · FastAPI · PostgreSQL
            </p>

            <p className="fu d4" style={{ fontSize: "1.05rem", color: "#9090B0", maxWidth: 620, margin: "0 auto 46px", lineHeight: 1.8, fontWeight: 300 }}>
              Desenvolvo sistemas orientados a negócio com foco em{" "}
              <strong style={{ color: "#E0E0F0", fontWeight: 500 }}>back-end robusto</strong>,{" "}
              <strong style={{ color: "#E0E0F0", fontWeight: 500 }}>automação de processos</strong>,{" "}
              <strong style={{ color: "#E0E0F0", fontWeight: 500 }}>APIs RESTful</strong> e soluções para{" "}
              <strong style={{ color: "#22D3EE", fontWeight: 500 }}>ambientes documentais críticos</strong> e{" "}
              <strong style={{ color: "#22D3EE", fontWeight: 500 }}>legal tech</strong>.
            </p>

            <div className="fu d5" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 60 }}>
              <button className="btn-p" onClick={() => scrollTo("projetos")}>
                Ver Projetos <ArrowRight size={15} />
              </button>
              <button className="btn-g" onClick={() => scrollTo("contato")}>
                <Mail size={14} /> Contato
              </button>
              <a href="https://github.com/elaboreregistratech-sudo" target="_blank" rel="noopener noreferrer" className="btn-g">
                <ExternalLink size={14} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/vit%C3%B3ria-novais-7161353b3/" target="_blank" rel="noopener noreferrer" className="btn-g">
                <ExternalLink size={14} /> LinkedIn
              </a>
            </div>

            {/* Hero stats */}
            <div className="fu d6 stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, maxWidth: 440, margin: "0 auto" }}>
              {[
                { n: "4+", label: "Projetos no portfólio" },
                { n: "3", label: "Formações relevantes" },
                { n: "5+", label: "Tecnologias back-end" },
              ].map((s) => (
                <div key={s.n} style={{ textAlign: "center", padding: "18px 10px", background: "rgba(10,10,22,0.8)", border: "1px solid rgba(255,255,255,0.055)", borderRadius: 6 }}>
                  <div className="f-syne" style={{ fontSize: "1.6rem", fontWeight: 800, color: "#22D3EE" }}>{s.n}</div>
                  <div style={{ fontSize: "0.68rem", color: "#555575", marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="sec-div" />

        {/* ── ABOUT ────────────────────────────────────────────────────────── */}
        <section id="sobre" style={{ padding: "90px 24px" }}>
          <div className="two-col" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <div>
              <div className="sec-label">Sobre</div>
              <h2 className="f-syne" style={{ fontSize: "clamp(1.9rem, 3vw, 2.5rem)", fontWeight: 700, marginBottom: 26, color: "#F0F0FF", lineHeight: 1.2, letterSpacing: "-0.01em" }}>
                Tecnologia com<br />
                <span className="grad">visão de negócio</span>
              </h2>
              <p style={{ color: "#8888A8", lineHeight: 1.85, marginBottom: 18, fontSize: "0.93rem" }}>
                Sou desenvolvedora full stack com forte orientação a back-end e um perfil pouco comum no mercado: a combinação de{" "}
                <strong style={{ color: "#D0D0E8" }}>Ciência da Computação</strong>,{" "}
                <strong style={{ color: "#D0D0E8" }}>Direito</strong> e experiência operacional em{" "}
                <strong style={{ color: "#D0D0E8" }}>fluxos jurídico-documentais e cartorários</strong>.
              </p>
              <p style={{ color: "#8888A8", lineHeight: 1.85, marginBottom: 18, fontSize: "0.93rem" }}>
                Essa trajetória me deu capacidade de traduzir operações complexas em software funcional — entendendo o problema de negócio com profundidade antes de escrever a primeira linha de código.
              </p>
              <p style={{ color: "#8888A8", lineHeight: 1.85, fontSize: "0.93rem" }}>
                Meu foco está em{" "}
                <strong style={{ color: "#22D3EE" }}>APIs RESTful robustas</strong>,{" "}
                <strong style={{ color: "#22D3EE" }}>automação de processos</strong>,{" "}
                <strong style={{ color: "#22D3EE" }}>integrações entre sistemas</strong> e{" "}
                <strong style={{ color: "#22D3EE" }}>soluções de legal tech</strong> para ambientes com alta exigência de rastreabilidade, conformidade e consistência de dados.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { Icon: Code2, title: "Full Stack Developer", desc: "React/TypeScript no front · NestJS/FastAPI no back · PostgreSQL na base" },
                { Icon: Zap, title: "Automação & APIs", desc: "Fluxos, integrações, webhooks e sistemas de workflow orientados à operação real" },
                { Icon: Shield, title: "Legal Tech & Registral", desc: "Domínio de fluxos cartorários, regularização imobiliária, REURB e compliance documental" },
                { Icon: Database, title: "Dados & Rastreabilidade", desc: "Modelagem relacional, trilhas de auditoria, dashboards e KPIs operacionais" },
              ].map(({ Icon, title, desc }) => (
                <div key={title} className="card" style={{ padding: "18px 22px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ color: "#22D3EE", marginTop: 2, flexShrink: 0 }}>
                    <Icon size={17} />
                  </div>
                  <div>
                    <div className="f-syne" style={{ fontSize: "0.86rem", fontWeight: 700, color: "#E0E0F0", marginBottom: 4 }}>{title}</div>
                    <div style={{ fontSize: "0.8rem", color: "#6868A0", lineHeight: 1.6 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="sec-div" />

        {/* ── STACK ────────────────────────────────────────────────────────── */}
        <section id="stack" style={{ padding: "90px 24px", background: "rgba(7,7,16,0.6)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 54 }}>
              <div className="sec-label" style={{ justifyContent: "center" }}>Stack Técnica</div>
              <h2 className="f-syne" style={{ fontSize: "clamp(1.9rem, 3vw, 2.3rem)", fontWeight: 700, color: "#F0F0FF", letterSpacing: "-0.01em" }}>
                Tecnologias que <span className="grad-c">utilizo em produção</span>
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(235px, 1fr))", gap: 20 }}>
              {STACK.map((g) => (
                <div key={g.group} className="card" style={{ padding: "24px 22px" }}>
                  <div className="f-mono" style={{ fontSize: "0.64rem", color: "#22D3EE", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 18 }}>
                    {g.group}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {g.items.map((item) => (
                      <span key={item} className="skill-tag">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="sec-div" />

        {/* ── PROJECTS ─────────────────────────────────────────────────────── */}
        <section id="projetos" style={{ padding: "90px 24px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ marginBottom: 52 }}>
              <div className="sec-label">Projetos</div>
              <h2 className="f-syne" style={{ fontSize: "clamp(1.9rem, 3vw, 2.3rem)", fontWeight: 700, color: "#F0F0FF", letterSpacing: "-0.01em" }}>
                Soluções com <span className="grad">contexto de negócio</span>
              </h2>
              <p style={{ marginTop: 12, color: "#6868A0", fontSize: "0.88rem", maxWidth: 520 }}>
                Cada projeto resolve um problema real de operações documentais, legal tech ou gestão de processos. Clique para expandir detalhes técnicos e de impacto.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {PROJECTS.map((p) => {
                const isOpen = expanded === p.id;
                return (
                  <div
                    key={p.id}
                    className="card"
                    style={{ padding: "28px", cursor: "pointer", borderColor: isOpen ? "rgba(34,211,238,0.32)" : "", boxShadow: isOpen ? "0 8px 40px rgba(34,211,238,0.06)" : "" }}
                    onClick={() => setExpanded(isOpen ? null : p.id)}
                  >
                    {/* Header row */}
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
                      <div style={{ flex: 1 }}>
                        <div className="f-mono" style={{ fontSize: "0.62rem", color: "#818CF8", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>
                          {p.category}
                        </div>
                        <h3 className="f-syne" style={{ fontSize: "1.15rem", fontWeight: 700, color: "#F0F0FF", marginBottom: 10 }}>{p.title}</h3>
                        <p style={{ color: "#7878A0", fontSize: "0.86rem", lineHeight: 1.7, maxWidth: 640 }}>{p.short}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 14 }}>
                          {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                        </div>
                      </div>
                      <div style={{ flexShrink: 0, marginTop: 4, transition: "transform 0.35s", transform: isOpen ? "rotate(90deg)" : "rotate(0)" }}>
                        <ChevronRight size={19} color={isOpen ? "#22D3EE" : "#404060"} />
                      </div>
                    </div>

                    {/* Expandable */}
                    <div className={`proj-body ${isOpen ? "open" : ""}`}>
                      <div style={{ borderTop: "1px solid rgba(255,255,255,0.055)", marginTop: 22, paddingTop: 24 }}>
                        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
                          <div>
                            <div style={{ marginBottom: 20 }}>
                              <div className="f-mono" style={{ fontSize: "0.62rem", color: "#22D3EE", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 8 }}>Problema</div>
                              <p style={{ fontSize: "0.83rem", color: "#8080A0", lineHeight: 1.75 }}>{p.problem}</p>
                            </div>
                            <div>
                              <div className="f-mono" style={{ fontSize: "0.62rem", color: "#818CF8", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 8 }}>Solução</div>
                              <p style={{ fontSize: "0.83rem", color: "#8080A0", lineHeight: 1.75 }}>{p.solution}</p>
                            </div>
                          </div>
                          <div>
                            <div className="f-mono" style={{ fontSize: "0.62rem", color: "#C084FC", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 12 }}>Destaques técnicos</div>
                            {p.features.map((f) => (
                              <div key={f} className="bullet" style={{ marginBottom: 7 }}>
                                <span className="bullet-arrow">›</span>
                                <span style={{ fontSize: "0.82rem", color: "#8080A0", lineHeight: 1.6 }}>{f}</span>
                              </div>
                            ))}
                            <div style={{ marginTop: 18 }}>
                              <div className="f-mono" style={{ fontSize: "0.62rem", color: "#22D3EE", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 8 }}>Impacto de negócio</div>
                              <p style={{ fontSize: "0.82rem", color: "#8080A0", lineHeight: 1.7 }}>{p.impact}</p>
                            </div>
                          </div>
                        </div>
                        <div style={{ marginTop: 22, display: "flex", gap: 10, flexWrap: "wrap" }} onClick={(e) => e.stopPropagation()}>
                          {p.title === "Cartório Workflow API" && (
                            <a
                              href="https://github.com/elaboreregistratech-sudo/cartorio-workflow-api"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-g"
                              style={{ padding: "8px 18px", fontSize: "0.76rem" }}
                            >
                              <ExternalLink size={13} /> Ver no GitHub
                            </a>
                          )}
                          {p.title === "Document Validator System" && (
                            <a
                              href="https://github.com/elaboreregistratech-sudo/document-validator-system"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-g"
                              style={{ padding: "8px 18px", fontSize: "0.76rem" }}
                            >
                              <ExternalLink size={13} /> Ver no GitHub
                            </a>
                          )}
                          {p.title === "Portfólio Profissional" && (
                            <a
                              href="https://github.com/elaboreregistratech-sudo/vitorianovaisdev"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-g"
                              style={{ padding: "8px 18px", fontSize: "0.76rem" }}
                            >
                              <ExternalLink size={13} /> Ver no GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <hr className="sec-div" />

        {/* ── DIFFERENTIALS ───────────────────────────────────────────────── */}
        <section id="diferenciais" style={{ padding: "90px 24px", background: "rgba(7,7,16,0.6)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ marginBottom: 52 }}>
              <div className="sec-label">Diferenciais</div>
              <h2 className="f-syne" style={{ fontSize: "clamp(1.9rem, 3vw, 2.3rem)", fontWeight: 700, color: "#F0F0FF", letterSpacing: "-0.01em" }}>
                Por que me <span className="grad">contratar</span>
              </h2>
              <p style={{ marginTop: 12, color: "#6868A0", fontSize: "0.88rem", maxWidth: 540 }}>
                Uma combinação técnica e profissional que vai além do código — com domínio de negócio, processos reais e capacidade de traduzir operação em software.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: 16 }}>
              {DIFFS.map(({ Icon, title, text }) => (
                <div key={title} className="diff-card">
                  <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <div style={{ color: "#22D3EE", flexShrink: 0, marginTop: 2 }}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className="f-syne" style={{ fontSize: "0.92rem", fontWeight: 700, color: "#E0E0F0", marginBottom: 9 }}>{title}</div>
                      <p style={{ fontSize: "0.82rem", color: "#7070A0", lineHeight: 1.78 }}>{text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="sec-div" />

        {/* ── EXPERIENCE ──────────────────────────────────────────────────── */}
        <section id="experiencia" style={{ padding: "90px 24px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ marginBottom: 48 }}>
              <div className="sec-label">Experiência</div>
              <h2 className="f-syne" style={{ fontSize: "clamp(1.9rem, 3vw, 2.3rem)", fontWeight: 700, color: "#F0F0FF", letterSpacing: "-0.01em" }}>
                Trajetória <span className="grad-c">profissional</span>
              </h2>
            </div>
            <div className="card" style={{ padding: "32px 36px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginBottom: 22, flexWrap: "wrap" }}>
                <div>
                  <h3 className="f-syne" style={{ fontSize: "1.05rem", fontWeight: 700, color: "#E0E0F0", marginBottom: 6 }}>
                    Operações Documentais & Processos Registrais
                  </h3>
                  <div className="f-mono" style={{ fontSize: "0.68rem", color: "#818CF8", letterSpacing: "0.08em" }}>
                    Área Imobiliária · Registral · Cartórios
                  </div>
                </div>
                <span className="tag" style={{ whiteSpace: "nowrap", fontSize: "0.64rem" }}>Trajetória profissional</span>
              </div>
              {[
                "Atuação em rotinas cartorárias, gestão documental e fluxos jurídico-documentais com alto volume operacional",
                "Experiência em REURB, regularização imobiliária, execução extrajudicial e conformidade registral",
                "Controle e análise de processos em ambientes regulados com exigência de rastreabilidade e auditabilidade",
                "Domínio prático de ambientes document-driven — base direta para desenvolvimento de sistemas de gestão documental e legal tech",
              ].map((pt) => (
                <div key={pt} className="bullet" style={{ marginBottom: 9 }}>
                  <span className="bullet-arrow">›</span>
                  <span style={{ fontSize: "0.85rem", color: "#7878A0", lineHeight: 1.7 }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="sec-div" />

        {/* ── EDUCATION ───────────────────────────────────────────────────── */}
        <section id="formacao" style={{ padding: "90px 24px", background: "rgba(7,7,16,0.6)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ marginBottom: 48 }}>
              <div className="sec-label">Formação</div>
              <h2 className="f-syne" style={{ fontSize: "clamp(1.9rem, 3vw, 2.3rem)", fontWeight: 700, color: "#F0F0FF", letterSpacing: "-0.01em" }}>
                Base <span className="grad">acadêmica</span>
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(275px, 1fr))", gap: 16 }}>
              {EDUCATION.map((ed) => (
                <div key={ed.degree} className="card" style={{ padding: "26px 24px" }}>
                  <div className="f-mono" style={{ fontSize: "0.6rem", color: "#22D3EE", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 14 }}>{ed.type}</div>
                  <div className="f-syne" style={{ fontSize: "0.93rem", fontWeight: 700, color: "#E0E0F0", lineHeight: 1.45, marginBottom: 12 }}>{ed.degree}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <GraduationCap size={13} color="#5858A0" />
                    <span style={{ fontSize: "0.78rem", color: "#6060A0", fontFamily: "'DM Sans', sans-serif" }}>{ed.institution}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="sec-div" />

        {/* ── CONTACT ─────────────────────────────────────────────────────── */}
        <section id="contato" style={{ padding: "90px 24px 110px" }}>
          <div style={{ maxWidth: 660, margin: "0 auto", textAlign: "center" }}>
            <div className="sec-label" style={{ justifyContent: "center" }}>Contato</div>
            <h2 className="f-syne" style={{ fontSize: "clamp(2rem, 4.5vw, 2.8rem)", fontWeight: 800, color: "#F0F0FF", marginBottom: 18, letterSpacing: "-0.02em" }}>
              Vamos conversar?
            </h2>
            <p style={{ color: "#7878A0", fontSize: "0.93rem", lineHeight: 1.8, maxWidth: 480, margin: "0 auto 44px" }}>
              Estou disponível para vagas de Full Stack Developer, Back-end Developer e Desenvolvedora de Sistemas — especialmente para projetos com automação, APIs, integrações e legal tech.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 36 }}>
              <a href={`mailto:${EMAIL}`} className="contact-row">
                <Mail size={16} color="#22D3EE" />
                <span>{EMAIL}</span>
                <button
                  onClick={handleCopy}
                  style={{ marginLeft: "auto", background: "none", border: "none", color: copied ? "#22D3EE" : "#404060", cursor: "pointer", display: "flex", alignItems: "center", transition: "color 0.2s" }}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </a>
              <a href="https://github.com/elaboreregistratech-sudo" target="_blank" rel="noopener noreferrer" className="contact-row">
                <ExternalLink size={16} color="#22D3EE" />
                <span>github.com/elaboreregistratech-sudo</span>
                <ExternalLink size={13} style={{ marginLeft: "auto", color: "#404060" }} />
              </a>
              <a href="https://www.linkedin.com/in/vit%C3%B3ria-novais-7161353b3/" target="_blank" rel="noopener noreferrer" className="contact-row">
                <ExternalLink size={16} color="#22D3EE" />
                <span>linkedin.com/in/vitória-novais-7161353b3</span>
                <ExternalLink size={13} style={{ marginLeft: "auto", color: "#404060" }} />
              </a>
            </div>

            <a href={`mailto:${EMAIL}`} className="btn-p" style={{ fontSize: "0.9rem", padding: "14px 34px" }}>
              Enviar mensagem <ArrowRight size={16} />
            </a>

            <p style={{ marginTop: 28, fontSize: "0.76rem", color: "#404060", fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.06em" }}>
              Disponível para oportunidades remotas, híbridas e presenciais
            </p>
          </div>
        </section>

        {/* ── FOOTER ──────────────────────────────────────────────────────── */}
        <footer style={{ borderTop: "1px solid rgba(255,255,255,0.045)", padding: "22px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, maxWidth: 1100, margin: "0 auto" }}>
          <span className="f-mono" style={{ fontSize: "0.67rem", color: "#363660", letterSpacing: "0.08em" }}>
            vitoria.novais<span style={{ color: "#4040A0" }}>.dev</span>
          </span>
          <span className="f-mono" style={{ fontSize: "0.67rem", color: "#363660", letterSpacing: "0.06em" }}>
            Full Stack Developer · {new Date().getFullYear()}
          </span>
          <div style={{ display: "flex", gap: 16 }}>
            {[
              { Icon: ExternalLink, href: "https://github.com/elaboreregistratech-sudo" },
              { Icon: ExternalLink, href: "https://www.linkedin.com/in/vit%C3%B3ria-novais-7161353b3/" },
              { Icon: Mail, href: `mailto:${EMAIL}` },
            ].map(({ Icon, href }) => (
              <a key={href} href={href} style={{ color: "#404060", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#22D3EE")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#404060")}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </footer>

      </div>
    </>
  );
}
