"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Factory,
  Globe,
  Medal,
  Phone,
  Shield,
  Sparkles,
  Zap,
  Menu,
  X,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

/* ------------------------------------------------------------------ */
/*  Data (preserved from original site)                               */
/* ------------------------------------------------------------------ */

const stats = [
  { value: "5.3M", label: "Frascos/mês", suffix: "capacidade produtiva" },
  { value: "4.460", label: "m² área total", suffix: "2.450 m² fabril" },
  { value: "10+", label: "Anos", suffix: "de excelência" },
  { value: "30+", label: "Marcas", suffix: "atendidas globalmente" },
];

const timeline = [
  {
    year: "2015",
    title: "Fundação",
    text: "Identificamos um nicho promissor em pintura e decoração de vidros com qualidade profissional para empresas de pequeno e médio porte.",
  },
  {
    year: "2017",
    title: "Qualidade",
    text: "Adquirimos um preciso controle de qualidade, unindo a expertise de nossos colaboradores com a agilidade dos nossos equipamentos.",
  },
  {
    year: "2019",
    title: "Escala",
    text: "Com investimentos contínuos em P&D técnico, adquirimos know-how no segmento, nos capacitando a atender grandes volumes.",
  },
  {
    year: "2020",
    title: "Consolidação",
    text: "Conquistamos a satisfação de nossos clientes com excelência e nos tornamos referência no setor.",
  },
  {
    year: "2021",
    title: "Nova Planta",
    text: "Inauguração da nova planta industrial com 4.460 m², elevando nossa capacidade para 5,3 milhões de frascos/mês.",
  },
];

const services = [
  {
    id: "pintura",
    title: "Pintura",
    subtitle: "Sólido, Degradê, Fosco, Translúcido",
    description:
      "Acabamento de alta precisão em frascos de vidro com tecnologia UV LED e fornos automatizados. Cores vibrantes, cobertura uniforme e durabilidade excepcional.",
    features: [
      "Cores personalizadas Pantone",
      "Acabamento sólido e translúcido",
      "Efeito degradê de alta precisão",
      "Resistência química certificada",
    ],
    href: "/pintura",
    image: "https://static.wixstatic.com/media/e45a64_3cf4f8cd6c3843eebf3ac8c36071ed75~mv2.jpg/v1/fit/w_600,h_600,q_80,enc_avif,quality_auto/e45a64_3cf4f8cd6c3843eebf3ac8c36071ed75~mv2.jpg",
  },
  {
    id: "serigrafia",
    title: "Serigrafia",
    subtitle: "Alta definição em vidro",
    description:
      "Impressão serigráfica industrial com registro preciso e secagem UV LED. Ideal para logotipos, textos e elementos gráficos com máxima definição.",
    features: [
      "Registro de alta precisão",
      "Secagem UV instantânea",
      "Múltiplas cores em linha",
      "Tintas de grau cosmético",
    ],
    href: "/serigrafia",
    image: "https://static.wixstatic.com/media/e45a64_d9d4a00a1c9a4da585abc421d6f70d9b~mv2.jpg/v1/fit/w_600,h_600,q_80,enc_avif,quality_auto/e45a64_d9d4a00a1c9a4da585abc421d6f70d9b~mv2.jpg",
  },
  {
    id: "hotstamping",
    title: "Hot Stamping",
    subtitle: "Acabamento metalizado premium",
    description:
      "Aplicação de foil metálico a quente com efeitos dourados, prateados e holográficos. Tecnologia de precisão para acabamentos sofisticados.",
    features: [
      "Foil ouro, prata e holográfico",
      "Alta aderência em vidro",
      "Brilho metálico duradouro",
      "Combinação com outros processos",
    ],
    href: "/hotstamping",
    image: "https://static.wixstatic.com/media/e45a64_f8c9ddd141c24cf88c23997dadb88edc~mv2.jpg/v1/fit/w_600,h_600,q_80,enc_avif,quality_auto/e45a64_f8c9ddd141c24cf88c23997dadb88edc~mv2.jpg",
  },
];

const technologies = [
  {
    icon: <Zap className="h-5 w-5" />,
    title: "CNC Híbrida",
    desc: "Sistema CNC de 6 eixos com precisão micrométrica para aplicação de pintura e serigrafia em alta velocidade.",
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    title: "UV LED",
    desc: "Tecnologia de cura UV LED de última geração com secagem instantânea, eficiência energética e zero emissão de solventes.",
  },
  {
    icon: <Factory className="h-5 w-5" />,
    title: "Automação",
    desc: "Linha de produção automatizada com esteiras inteligentes, controle de qualidade por visão computacional e rastreabilidade total.",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Qualidade",
    desc: "Laboratório interno de controle com espectrofotometria, testes de aderência, resistência química e simulação de envelhecimento.",
  },
];

const clients = [
  "Natura",
  "Avon",
  "Beyoung",
  "Tânia Bulhões",
  "Granado",
  "Johnson & Johnson",
  "Fareva",
  "Jequiti",
  "Naturelle",
  "Heinz",
  "Expak",
];

const differentiators = [
  {
    stat: "5.300.000",
    label: "frascos/mês",
    title: "Escala Produtiva",
    desc: "Capacidade instalada de 5,3 milhões de unidades/mês em planta de 4.460 m² com operação em múltiplos turnos.",
  },
  {
    stat: "ISO 9001",
    label: "padrão qualidade",
    title: "Qualidade Certificada",
    desc: "Processos padronizados com controle estatístico, rastreabilidade total e laboratório interno de metrologia.",
  },
  {
    stat: "CNC 6",
    label: "eixos",
    title: "Inovação Tecnológica",
    desc: "Investimento contínuo em P&D com máquinas CNC híbridas de 6 eixos e tecnologia UV LED proprietária.",
  },
  {
    stat: "Zero",
    label: "solventes",
    title: "Sustentabilidade",
    desc: "Processo UV LED sem emissão de VOCs, gestão de resíduos certificada e eficiência energética comprovada.",
  },
];

const gallery = [
  "https://static.wixstatic.com/media/e2becc_a96714259e51455fa75fa73dcb3610bf~mv2.png/v1/fit/w_600,h_400,q_80,enc_avif,quality_auto/e2becc_a96714259e51455fa75fa73dcb3610bf~mv2.png",
  "https://static.wixstatic.com/media/e2becc_9146a7efce964bf08f7f725084656efe~mv2.png/v1/fit/w_600,h_400,q_80,enc_avif,quality_auto/e2becc_9146a7efce964bf08f7f725084656efe~mv2.png",
  "https://static.wixstatic.com/media/e2becc_481fc95f0463455db115c60a4d817a8e~mv2.png/v1/fit/w_600,h_400,q_80,enc_avif,quality_auto/e2becc_481fc95f0463455db115c60a4d817a8e~mv2.png",
  "https://static.wixstatic.com/media/e2becc_0db77d44be3e4680850387437245c4aa~mv2.png/v1/fit/w_600,h_400,q_80,enc_avif,quality_auto/e2becc_0db77d44be3e4680850387437245c4aa~mv2.png",
  "https://static.wixstatic.com/media/e2becc_8addeef6ec2042dd8cd8ab08a2479f8a~mv2.png/v1/fit/w_600,h_400,q_80,enc_avif,quality_auto/e2becc_8addeef6ec2042dd8cd8ab08a2479f8a~mv2.png",
  "https://static.wixstatic.com/media/e2becc_375048b106e14657a239b71ed4b960f2~mv2.png/v1/fit/w_600,h_460,q_80,enc_avif,quality_auto/e2becc_375048b106e14657a239b71ed4b960f2~mv2.png",
];

const blogPosts = [
  {
    title: "Tendências em embalagens premium para cosméticos",
    tag: "Cosméticos",
    date: "2025",
  },
  {
    title: "Como a decoração de vidro transforma a percepção de marca",
    tag: "Branding",
    date: "2025",
  },
  {
    title: "UV LED: a revolução sustentável na decoração industrial",
    tag: "Tecnologia",
    date: "2025",
  },
];

/* ------------------------------------------------------------------ */
/*  Reusable Components                                                */
/* ------------------------------------------------------------------ */

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
      {children}
    </span>
  );
}

function FadeInSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({
  badge,
  title,
  subtitle,
}: {
  badge: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col items-start gap-4">
      <SectionBadge>{badge}</SectionBadge>
      <h2 className="text-3xl font-light tracking-[-0.02em] text-neutral-900 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-lg leading-relaxed text-neutral-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Page                                                          */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Pular para o conteúdo
      </a>

      {/* ============================================================ */}
      {/*  NAVIGATION                                                    */}
      {/* ============================================================ */}

      <header className="fixed inset-x-0 top-0 z-50 border-b border-neutral-200/60 bg-white/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="Special Decor — Início"
          >
            <span className="text-xl font-bold tracking-[-0.03em] text-neutral-900">
              SPECIAL<span className="font-light text-neutral-400">DECOR</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 lg:flex">
            {["Home", "Quem Somos", "Processos", "Portfólio", "Contato"].map(
              (item) => (
                <Link
                  key={item}
                  href={
                    item === "Home"
                      ? "/"
                      : item === "Quem Somos"
                        ? "/quemsomos"
                        : item === "Processos"
                          ? "/produtos"
                          : item === "Portfólio"
                            ? "/projects-8"
                            : "/contato"
                  }
                  className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900"
                >
                  {item}
                </Link>
              ),
            )}
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-neutral-700"
            >
              Solicitar Orçamento
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="inline-flex items-center justify-center rounded-lg p-2 text-neutral-600 lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </nav>

        {/* Mobile nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-neutral-100 bg-white lg:hidden"
            >
              <div className="flex flex-col gap-1 px-6 py-4">
                {["Home", "Quem Somos", "Processos", "Portfólio", "Contato"].map(
                  (item) => (
                    <Link
                      key={item}
                      href={
                        item === "Home"
                          ? "/"
                          : item === "Quem Somos"
                            ? "/quemsomos"
                            : item === "Processos"
                              ? "/produtos"
                              : item === "Portfólio"
                                ? "/projects-8"
                                : "/contato"
                      }
                      className="rounded-lg px-3 py-3 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item}
                    </Link>
                  ),
                )}
                <Link
                  href="/contato"
                  className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 px-5 py-3 text-sm font-semibold text-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Solicitar Orçamento
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content">
        {/* ======================================================== */}
        {/*  HERO SECTION                                             */}
        {/* ======================================================== */}

        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-neutral-950 px-6 pt-24">
          {/* Background gradient */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-950 to-neutral-950" />
          <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDE4YzAtMS4xLjktMiAyLTJoMnYtMmgtMnYyYy0xLjEgMC0yIC45LTIgMnYyYy0xLjEgMC0yIC45LTIgMnYyaC0ydjJoMnYtMmMxLjEgMCAyLS45IDItMmgtMmMtMS4xIDAtMi0uOS0yLTJ2LTJjMC0xLjEuOS0yIDItMmgyVjE2aDJ2MnptLTEyIDI0YzAtMS4xLjktMiAyLTJoMnYtMmgtMnYyYy0xLjEgMC0yIC45LTIgMnYyYy0xLjEgMC0yIC45LTIgMnYyaC0ydjJoMnYtMmMxLjEgMCAyLS45IDItMmgtMmMtMS4xIDAtMi0uOS0yLTJ2LTJjMC0xLjEuOS0yIDItMmgyVjQwaDJ2MnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <span className="inline-block rounded-full border border-neutral-700 bg-neutral-800/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-300 backdrop-blur-sm">
                Líder em Decoração Industrial de Vidros
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
              className="mt-8 text-4xl font-extralight leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Precisão industrial
              <br />
              <span className="font-semibold">que transforma</span>
              <br />
              vidro em desejo
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400"
            >
              Somos a maior indústria independente de pintura, serigrafia e hot
              stamping em frascos de vidro da América Latina. Tecnologia CNC de
              precisão, escala de 5,3 milhões de unidades por mês.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-neutral-900 transition-all hover:bg-neutral-200 hover:scale-105"
              >
                Solicitar Orçamento
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://api.whatsapp.com/send?phone=5511940540049"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-neutral-400 hover:bg-neutral-800/40"
              >
                <Phone className="h-4 w-4" />
                WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Stats bar */}
          <div className="relative z-10 mt-20 w-full max-w-5xl">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-800 md:grid-cols-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.25, 0.1, 0.25, 1],
                    delay: 0.6 + i * 0.1,
                  }}
                  className="flex flex-col items-center gap-2 bg-neutral-900 px-6 py-8 text-center"
                >
                  <span className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {stat.value}
                  </span>
                  <span className="text-sm font-medium text-neutral-400">
                    {stat.label}
                  </span>
                  <span className="text-xs text-neutral-600">{stat.suffix}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <div className="flex flex-col items-center gap-2 text-neutral-600">
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">
                Role
              </span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="h-6 w-px bg-neutral-600"
              />
            </div>
          </motion.div>
        </section>

        {/* ======================================================== */}
        {/*  ABOUT SECTION                                             */}
        {/* ======================================================== */}

        <section className="bg-white px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <FadeInSection>
              <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
                <div className="flex flex-col gap-8">
                  <SectionHeader
                    badge="Nossa História"
                    title="Inovação que nasceu do vidro"
                    subtitle="Da visão empreendedora em 2015 à liderança latino-americana em decoração industrial de frascos, construímos uma história de precisão, qualidade e parceria."
                  />

                  <div className="grid grid-cols-2 gap-6">
                    {[
                      {
                        title: "Missão",
                        text: "Atender as necessidades de nossos clientes com flexibilidade, pontualidade, agilidade, qualidade e eficácia.",
                      },
                      {
                        title: "Filosofia",
                        text: "Proporcionar atendimento eficaz em seus projetos, sempre buscando oferecer segurança para sua concretização.",
                      },
                    ].map((item) => (
                      <div key={item.title} className="rounded-2xl border border-neutral-100 bg-neutral-50 p-6">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                          {item.title}
                        </h4>
                        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timeline */}
                <div className="relative flex flex-col gap-0">
                  {timeline.map((item, i) => (
                    <div
                      key={item.year}
                      className="group relative flex gap-6 pb-10"
                    >
                      {/* Line */}
                      {i < timeline.length - 1 && (
                        <div className="absolute left-[19px] top-10 bottom-0 w-px bg-neutral-200" />
                      )}
                      {/* Dot */}
                      <div className="relative mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-neutral-200 bg-white transition-all group-hover:border-neutral-900 group-hover:bg-neutral-900">
                        <span className="text-xs font-bold text-neutral-400 transition-all group-hover:text-white">
                          {item.year.slice(2)}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-neutral-400">
                          {item.year}
                        </span>
                        <h4 className="mt-1 text-base font-semibold text-neutral-900">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* ======================================================== */}
        {/*  TECHNOLOGIES SECTION                                      */}
        {/* ======================================================== */}

        <section className="bg-neutral-50 px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <FadeInSection>
              <SectionHeader
                badge="Tecnologia & Processos"
                title="Excelência técnica em cada detalhe"
                subtitle="Investimos continuamente em equipamentos de última geração para entregar acabamentos com precisão industrial e qualidade cosmética."
              />
            </FadeInSection>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {technologies.map((tech, i) => (
                <FadeInSection key={tech.title} delay={i * 0.1}>
                  <div className="group rounded-2xl border border-neutral-200 bg-white p-8 transition-all hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-200/50">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-900 text-white transition-all group-hover:scale-110">
                      {tech.icon}
                    </div>
                    <h4 className="mt-6 text-lg font-semibold text-neutral-900">
                      {tech.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                      {tech.desc}
                    </p>
                  </div>
                </FadeInSection>
              ))}
            </div>

            {/* Process image */}
            <FadeInSection delay={0.2}>
              <div className="mt-16 overflow-hidden rounded-3xl border border-neutral-200">
                <Image
                  src="https://static.wixstatic.com/media/e2becc_4397349e94fb47d29bc77f0e00be89bd~mv2.png/v1/fit/w_1200,h_500,q_80,enc_avif,quality_auto/e2becc_4397349e94fb47d29bc77f0e00be89bd~mv2.png"
                  alt="Linha de produção automatizada Special Decor — pintura e serigrafia em frascos de vidro"
                  width={1200}
                  height={500}
                  className="h-auto w-full object-cover"
                  loading="lazy"
                />
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* ======================================================== */}
        {/*  SERVICES SECTION                                          */}
        {/* ======================================================== */}

        <section className="bg-white px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <FadeInSection>
              <SectionHeader
                badge="Nossos Serviços"
                title="Soluções completas em decoração industrial"
              />
            </FadeInSection>

            <div className="mt-16 grid gap-8 lg:grid-cols-3">
              {services.map((service, i) => (
                <FadeInSection key={service.id} delay={i * 0.12}>
                  <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-all hover:shadow-xl hover:shadow-neutral-200/50">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <h3 className="text-2xl font-bold text-white">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-sm text-white/80">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col gap-4 p-6">
                      <p className="text-sm leading-relaxed text-neutral-600">
                        {service.description}
                      </p>
                      <ul className="flex flex-col gap-2">
                        {service.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-2 text-sm text-neutral-500"
                          >
                            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-neutral-900" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-4">
                        <Link
                          href={service.href}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-900 transition-colors hover:text-neutral-600"
                        >
                          Ver detalhes
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/*  GALLERY SECTION                                           */}
        {/* ======================================================== */}

        <section className="bg-neutral-950 px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <FadeInSection>
              <div className="flex flex-col items-start gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-800/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                  Galeria Premium
                </span>
                <h2 className="text-3xl font-light tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
                  Onde a precisão encontra a beleza
                </h2>
                <p className="max-w-xl text-lg leading-relaxed text-neutral-400">
                  Cada frasco é tratado como peça única. Acabamentos que elevam
                  o valor percebido da sua marca.
                </p>
              </div>
            </FadeInSection>

            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((src, i) => (
                <FadeInSection key={src} delay={i * 0.08}>
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-800">
                    <Image
                      src={src}
                      alt={`Portfólio Special Decor — acabamento ${i + 1}`}
                      fill
                      className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-90"
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                </FadeInSection>
              ))}
            </div>

            <FadeInSection delay={0.3}>
              <div className="mt-10 text-center">
                <Link
                  href="/projects-8"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-neutral-400 hover:bg-neutral-800/40"
                >
                  Ver portfólio completo
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* ======================================================== */}
        {/*  CLIENTS & TRUST                                           */}
        {/* ======================================================== */}

        <section className="bg-white px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <FadeInSection>
              <SectionHeader
                badge="Provas Sociais"
                title="Marcas que confiam na nossa excelência"
                subtitle="Atendemos as principais marcas dos setores cosmético, farmacêutico e de bens de consumo no Brasil e no exterior."
              />
            </FadeInSection>

            {/* Client logos grid */}
            <FadeInSection delay={0.1}>
              <div className="mt-16 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
                {clients.map((client) => (
                  <div
                    key={client}
                    className="flex items-center justify-center rounded-xl border border-neutral-100 bg-neutral-50 px-6 py-4 transition-all hover:border-neutral-200 hover:shadow-sm"
                  >
                    <span className="text-sm font-semibold tracking-wide text-neutral-400">
                      {client}
                    </span>
                  </div>
                ))}
              </div>
            </FadeInSection>

            {/* CTA mid-section */}
            <FadeInSection delay={0.2}>
              <div className="mt-20 flex flex-col items-center gap-6 rounded-3xl border border-neutral-200 bg-neutral-50 p-12 text-center sm:p-16">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
                  Quer fazer parte desse portfólio?
                </span>
                <h3 className="text-2xl font-light text-neutral-900 sm:text-3xl">
                  Transforme seus frascos em ícones de desejo
                </h3>
                <Link
                  href="/contato"
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-neutral-700 hover:scale-105"
                >
                  Solicitar Orçamento
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeInSection>
          </div>
        </section>

        {/* ======================================================== */}
        {/*  COMPETITIVE ADVANTAGES                                    */}
        {/* ======================================================== */}

        <section className="bg-neutral-50 px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <FadeInSection>
              <SectionHeader
                badge="Diferenciais"
                title="Por que somos a escolha certa"
              />
            </FadeInSection>

            <div className="mt-16 grid gap-6 sm:grid-cols-2">
              {differentiators.map((d, i) => (
                <FadeInSection key={d.title} delay={i * 0.1}>
                  <div className="group flex items-start gap-6 rounded-2xl border border-neutral-200 bg-white p-8 transition-all hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-200/50">
                    <div className="flex flex-col items-center">
                      <span className="text-3xl font-bold tracking-tight text-neutral-900">
                        {d.stat}
                      </span>
                      <span className="mt-1 text-xs font-medium uppercase tracking-wider text-neutral-400">
                        {d.label}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-900">
                        {d.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                        {d.desc}
                      </p>
                    </div>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/*  INTERNATIONAL SECTION                                     */}
        {/* ======================================================== */}

        <section className="bg-white px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
              <FadeInSection>
                <div className="flex flex-col gap-8">
                  <SectionHeader
                    badge="Presença Global"
                    title="Padrão internacional de qualidade"
                    subtitle="Atuamos em toda a América Latina com processos certificados e logística integrada para atender clientes em qualquer lugar do mundo."
                  />
                  <div className="flex flex-col gap-3">
                    {[
                      { icon: <Globe className="h-4 w-4" />, text: "Exportação para América Latina" },
                      { icon: <Medal className="h-4 w-4" />, text: "Padrões globais de qualidade cosmética" },
                      { icon: <Shield className="h-4 w-4" />, text: "Certificações e compliance internacional" },
                    ].map((item) => (
                      <div
                        key={item.text}
                        className="flex items-center gap-3 rounded-xl border border-neutral-100 px-5 py-4 transition-all hover:border-neutral-200"
                      >
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-900 text-white">
                          {item.icon}
                        </div>
                        <span className="text-sm font-medium text-neutral-700">
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeInSection>

              <FadeInSection delay={0.15}>
                <div className="relative overflow-hidden rounded-3xl border border-neutral-200">
                  <Image
                    src="https://static.wixstatic.com/media/e2becc_a96714259e51455fa75fa73dcb3610bf~mv2.png/v1/fit/w_700,h_500,q_80,enc_avif,quality_auto/e2becc_a96714259e51455fa75fa73dcb3610bf~mv2.png"
                    alt="Fachada da planta industrial Special Decor"
                    width={700}
                    height={500}
                    className="h-auto w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute bottom-6 left-6 rounded-xl bg-white/90 backdrop-blur-md px-5 py-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      Planta Industrial
                    </span>
                    <p className="mt-1 text-sm font-medium text-neutral-900">
                      Sede — 4.460 m² — São Paulo, Brasil
                    </p>
                  </div>
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/*  BLOG / CONTENT                                            */}
        {/* ======================================================== */}

        <section className="bg-neutral-50 px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl">
            <FadeInSection>
              <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeader
                  badge="Conteúdo"
                  title="Insights da indústria"
                  subtitle="Tendências, inovações e conhecimento técnico sobre decoração industrial de vidros."
                />
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-900 transition-colors hover:text-neutral-600"
                >
                  Ver todos os artigos
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </FadeInSection>

            <div className="mt-16 grid gap-6 sm:grid-cols-3">
              {blogPosts.map((post, i) => (
                <FadeInSection key={post.title} delay={i * 0.1}>
                  <a
                    href="#"
                    className="group flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6 transition-all hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-200/50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold text-white">
                        {post.tag}
                      </span>
                      <span className="text-xs text-neutral-400">{post.date}</span>
                    </div>
                    <h4 className="text-base font-semibold leading-snug text-neutral-900 transition-colors group-hover:text-neutral-600">
                      {post.title}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-900">
                      Ler artigo
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </a>
                </FadeInSection>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/*  CONTACT / CTA FINAL                                       */}
        {/* ======================================================== */}

        <section className="relative overflow-hidden bg-neutral-950 px-6 py-24 sm:py-32">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-950 to-neutral-950" />

          <div className="relative z-10 mx-auto max-w-7xl">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
              <FadeInSection>
                <div className="flex flex-col gap-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-800/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
                    Contato
                  </span>
                  <h2 className="text-3xl font-light tracking-[-0.02em] text-white sm:text-4xl">
                    Vamos criar algo extraordinário juntos
                  </h2>
                  <p className="text-lg leading-relaxed text-neutral-400">
                    Fale conosco ou agende uma visita técnica à nossa planta
                    industrial. Nossa equipe está pronta para atender seu
                    projeto.
                  </p>

                  <div className="mt-4 flex flex-col gap-4">
                    {[
                      { label: "Telefone", value: "(11) 3564-5317", href: "tel:+551135645317" },
                      { label: "WhatsApp", value: "(11) 94054-0049", href: "https://api.whatsapp.com/send?phone=5511940540049" },
                      { label: "E-mail", value: "comercial@specialdecor.ind.br", href: "mailto:comercial@specialdecor.ind.br" },
                      { label: "Endereço", value: "R. André de Leão, 143 — Socorro, São Paulo — SP, 04762-030", href: "https://g.page/specialdecorartvidros?share" },
                    ].map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-4 rounded-xl border border-neutral-800 px-5 py-4 transition-all hover:border-neutral-600 hover:bg-neutral-900/50"
                      >
                        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                          {item.label}
                        </span>
                        <span className="text-sm font-medium text-white">
                          {item.value}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </FadeInSection>

              <FadeInSection delay={0.15}>
                <div className="rounded-3xl border border-neutral-800 bg-neutral-900/50 p-8 backdrop-blur-sm sm:p-10">
                  <h3 className="text-xl font-semibold text-white">
                    Solicitar Orçamento
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400">
                    Preencha os dados e nossa equipe retornará em até 24 horas.
                  </p>
                  <form className="mt-8 flex flex-col gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-neutral-400"
                        >
                          Nome
                        </label>
                        <input
                          type="text"
                          id="name"
                          className="w-full rounded-xl border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm text-white placeholder-neutral-500 transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                          placeholder="Seu nome"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-neutral-400"
                        >
                          E-mail
                        </label>
                        <input
                          type="email"
                          id="email"
                          className="w-full rounded-xl border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm text-white placeholder-neutral-500 transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                          placeholder="seu@email.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="company"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-neutral-400"
                      >
                        Empresa
                      </label>
                      <input
                        type="text"
                        id="company"
                        className="w-full rounded-xl border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm text-white placeholder-neutral-500 transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                        placeholder="Nome da sua empresa"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-neutral-400"
                      >
                        Mensagem
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        className="w-full resize-none rounded-xl border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm text-white placeholder-neutral-500 transition-colors focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                        placeholder="Descreva seu projeto ou necessidade..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-neutral-900 transition-all hover:bg-neutral-200 hover:scale-105"
                    >
                      Enviar solicitação
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>
      </main>

      {/* ============================================================ */}
      {/*  FOOTER                                                       */}
      {/* ============================================================ */}

      <footer className="border-t border-neutral-200 bg-white px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="flex flex-col gap-4">
              <span className="text-xl font-bold tracking-[-0.03em] text-neutral-900">
                SPECIAL<span className="font-light text-neutral-400">DECOR</span>
              </span>
              <p className="text-sm leading-relaxed text-neutral-500">
                A arte de encantar nossos clientes. Preparação, Sintonia,
                Interesse, Solução e Fechamento.
              </p>
              <div className="flex items-center gap-3">
                {[
                  { icon: <Facebook className="h-4 w-4" />, href: "http://www.facebook.com/SpecialDecorArt", label: "Facebook" },
                  { icon: <Instagram className="h-4 w-4" />, href: "https://instagram.com/specialdecorartvidros", label: "Instagram" },
                  { icon: <Linkedin className="h-4 w-4" />, href: "https://www.linkedin.com/in/special-decor-art-em-vidros-ltda-713456179/", label: "LinkedIn" },
                  { icon: <Youtube className="h-4 w-4" />, href: "https://www.youtube.com/channel/UCUKSRX7_7LqSzIdLOqrOpLg", label: "YouTube" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 text-neutral-400 transition-all hover:border-neutral-900 hover:text-neutral-900"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h5 className="text-sm font-semibold uppercase tracking-wider text-neutral-900">
                Links Úteis
              </h5>
              <div className="mt-4 flex flex-col gap-2">
                {[
                  { label: "Código de Conduta", href: "#" },
                  { label: "Políticas de RH", href: "#" },
                  { label: "Política da Qualidade", href: "#" },
                  { label: "Trabalhe Conosco", href: "/trabalheconosco" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h5 className="text-sm font-semibold uppercase tracking-wider text-neutral-900">
                Processos
              </h5>
              <div className="mt-4 flex flex-col gap-2">
                {["Pintura", "Serigrafia", "Hot Stamping"].map((s) => (
                  <a
                    key={s}
                    href={`/${s.toLowerCase().replace(" ", "")}`}
                    className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h5 className="text-sm font-semibold uppercase tracking-wider text-neutral-900">
                Contato
              </h5>
              <div className="mt-4 flex flex-col gap-2 text-sm text-neutral-500">
                <p>R. André de Leão, 143</p>
                <p>Vila Socorro, São Paulo — SP</p>
                <p>04762-030</p>
                <p className="mt-2">(11) 3564-5317</p>
                <p>comercial@specialdecor.ind.br</p>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-neutral-100 pt-8 text-center text-xs text-neutral-400">
            © {new Date().getFullYear()} Special Decor Art em Vidros LTDA — ME.
            CNPJ/MF nº 12.826.733/0001-69. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </>
  );
}
