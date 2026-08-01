import {
  Asterisk,
  ArrowRight,
  ArrowUpRight,
  AtSign,
  Baby,
  Flower2,
  Gift,
  Heart,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  MessageCircleHeart,
  Package,
  Ribbon,
  Scissors,
  Shirt,
  Sparkles,
  Spool,
  Waves,
  X,
} from "lucide-react";

const projects = [
  {
    category: "ENXOVAL",
    title: "BEM-VINDO, BEBÊ",
    label: "Foto de enxoval · em breve",
    tone: "bg-petal",
  },
  {
    category: "BATIZADO",
    title: "MEMÓRIA ESPECIAL",
    label: "Foto de batizado · em breve",
    tone: "bg-sky",
  },
  {
    category: "PERSONALIZADO",
    title: "FEITO PRA VOCÊ",
    label: "Foto de bordado · em breve",
    tone: "bg-lilac",
  },
  {
    category: "PRESENTE",
    title: "CARINHO EM LINHAS",
    label: "Foto de presente · em breve",
    tone: "bg-lime/70",
  },
];

const services = [
  { icon: Baby, title: "Bordados infantis", description: "Toalhas, mantas e peças delicadas para os pequenos." },
  { icon: Shirt, title: "Enxovais personalizados", description: "Conjuntos pensados para acompanhar momentos especiais." },
  { icon: Ribbon, title: "Batizados", description: "Peças únicas para celebrar e guardar na memória." },
  { icon: Gift, title: "Presentes afetivos", description: "Criações personalizadas para surpreender quem você ama." },
  { icon: Scissors, title: "Bordado sob medida", description: "Sua ideia transformada em uma peça feita especialmente para você." },
  { icon: Package, title: "Lembranças especiais", description: "Detalhes bordados para datas que merecem ser lembradas." },
];

const aboutItems = [
  { icon: Shirt, label: "Enxovais" },
  { icon: Spool, label: "Toalhas bordadas" },
  { icon: Ribbon, label: "Batizados" },
  { icon: Package, label: "Kits especiais" },
  { icon: HeartHandshake, label: "Presentes afetivos" },
];

const testimonials = [
  {
    quote: "A peça ficou ainda mais linda do que eu imaginava. Dá para sentir o carinho em cada detalhe.",
    name: "— Mariana, Curitiba",
  },
  {
    quote: "Atendimento cuidadoso, acabamento impecável e uma entrega que emocionou toda a família.",
    name: "— Ana Paula, São José dos Pinhais",
  },
  {
    quote: "A Sil entendeu a ideia e transformou tudo em uma lembrança que vamos guardar para sempre.",
    name: "— Camila, Curitiba",
  },
];

function PhotoPlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`photo-slot relative grid min-w-0 place-items-center overflow-hidden ${className}`}
      aria-label={label}
    >
      <span className="relative z-10 max-w-[82%] rounded-full border border-plum/30 bg-cream/90 px-2.5 py-2 text-center text-[8px] font-bold uppercase tracking-[0.11em] text-plum shadow-sm sm:px-3 sm:text-[9px] sm:tracking-[0.13em]">
        {label}
      </span>
    </div>
  );
}

function ArrowButton({ label }: { label: string }) {
  return (
    <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-wine transition-transform group-hover:translate-x-1" aria-label={label}>
      <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
    </span>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-cream text-ink">
      <header className="relative z-40 mx-auto flex w-full max-w-[1280px] items-center justify-between gap-3 px-4 py-5 sm:px-8 sm:py-7 lg:px-14">
        <a href="#inicio" className="flex items-center gap-3 text-wine" aria-label="Bordados da Sil - início">
          <Spool className="h-7 w-7 text-lime sm:h-8 sm:w-8" strokeWidth={2} aria-hidden="true" />
          <span className="font-display text-[16px] leading-[0.86] tracking-[-0.04em] sm:text-[22px]">
            BORDADOS<br />DA SIL
          </span>
        </a>

        <nav className="hidden items-center gap-5 text-[9px] font-bold uppercase tracking-[0.08em] text-plum md:flex lg:gap-8 lg:text-[10px]" aria-label="Navegação principal">
          <a href="#portfolio" className="hover:text-wine">Trabalhos</a>
          <a href="#servicos" className="hover:text-wine">Serviços</a>
          <a href="#sobre" className="hover:text-wine">Sobre</a>
          <a href="#experiencia" className="hover:text-wine">Experiência</a>
          <a href="#contato" className="hover:text-wine">Contato</a>
        </nav>

        <a href="#contato" className="group hidden items-center gap-3 rounded-full bg-wine px-5 py-3 text-[9px] font-bold uppercase tracking-[0.1em] text-cream md:flex lg:px-6">
          Vamos criar <Sparkles className="h-4 w-4 text-lime transition-transform group-hover:rotate-12" strokeWidth={2} aria-hidden="true" />
        </a>

        <details className="group md:hidden">
          <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-full bg-wine text-xl text-cream marker:content-none" aria-label="Abrir menu">
            <Menu className="h-[18px] w-[18px] group-open:hidden" strokeWidth={2} aria-hidden="true" />
            <X className="hidden h-[18px] w-[18px] group-open:block" strokeWidth={2} aria-hidden="true" />
          </summary>
          <nav className="absolute left-4 right-4 top-[72px] flex flex-col rounded-[24px] bg-plum p-4 text-[11px] font-bold uppercase tracking-[0.08em] text-cream shadow-[0_18px_45px_rgba(38,5,54,0.3)]" aria-label="Navegação móvel">
            <a href="#portfolio" className="border-b border-cream/15 px-3 py-3">Trabalhos</a>
            <a href="#servicos" className="border-b border-cream/15 px-3 py-3">Serviços</a>
            <a href="#sobre" className="border-b border-cream/15 px-3 py-3">Sobre</a>
            <a href="#experiencia" className="border-b border-cream/15 px-3 py-3">Experiência</a>
            <a href="#contato" className="mt-3 rounded-full bg-lime px-4 py-3 text-center text-plum">Vamos criar</a>
          </nav>
        </details>
      </header>

      <section id="inicio" className="relative mx-auto w-full max-w-[1280px] px-4 pb-12 pt-6 sm:px-8 sm:pb-16 sm:pt-10 lg:min-h-[690px] lg:px-14 lg:pb-24 lg:pt-14">
        <div className="pointer-events-none absolute -left-24 top-36 h-60 w-60 rounded-full border-[46px] border-petal opacity-80 sm:h-72 sm:w-72 sm:border-[58px]" />
        <Asterisk className="absolute left-2 top-20 h-12 w-12 rotate-12 text-magenta sm:left-8 sm:top-24 sm:h-16 sm:w-16 lg:left-12" strokeWidth={1.7} aria-hidden="true" />
        <Sparkles className="absolute left-[48%] top-28 hidden h-10 w-10 text-lime lg:block" strokeWidth={1.8} aria-hidden="true" />

        <div className="relative z-20 min-w-0 max-w-[760px] lg:max-w-[640px] xl:max-w-[700px]">
          <h1 className="hero-title font-display leading-[0.84] tracking-[-0.055em] text-wine">
            BORDADOS<br />QUE CONTAM<br />
            <span className="relative inline-block">
              HISTÓRIAS
              <em className="unique-script absolute left-[43%] font-script font-normal tracking-normal text-magenta">únicas</em>
            </span>
          </h1>
          <p className="mt-16 max-w-[440px] text-[15px] leading-[1.65] text-plum sm:mt-20 sm:text-[16px]">
            Bordados personalizados, criados em Curitiba com cuidado, delicadeza e muito carinho para transformar momentos em memórias.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-5">
            <a href="#portfolio" className="group flex items-center gap-4 rounded-full bg-lime px-5 py-3 text-[8px] font-bold uppercase tracking-[0.1em] text-plum sm:gap-5 sm:px-6 sm:text-[9px]">
              Ver trabalhos <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
            </a>
            <a href="#sobre" className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-[0.1em] text-plum sm:text-[9px]">Conheça a Sil <span className="grid h-5 w-5 place-items-center rounded-full border border-plum"><ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" /></span></a>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-12 h-[350px] w-full max-w-[430px] min-[480px]:h-[390px] sm:mt-14 sm:h-[460px] sm:max-w-[510px] lg:absolute lg:bottom-0 lg:right-4 lg:mt-0 lg:w-[48%] lg:max-w-[600px] xl:right-8">
          <div className="absolute right-0 top-0 h-[95%] w-[86%] rounded-t-[48%] bg-magenta" />
          <div className="sunburst absolute right-[12%] top-[9%] h-36 w-36 text-cream/80 sm:h-48 sm:w-48" />
          <div className="absolute -left-[4%] bottom-0 h-[46%] w-[47%] rounded-t-full bg-wine" />
          <PhotoPlaceholder label="Foto principal da Sil · em breve" className="absolute bottom-0 right-[5%] h-[86%] w-[70%] rounded-t-[46%] border-4 border-cream/70 bg-lilac" />
          <div className="absolute bottom-[12%] left-[1%] grid h-20 w-20 rotate-[-8deg] place-items-center rounded-full border-[7px] border-petal bg-cream text-center text-[7px] font-bold uppercase leading-[1.25] tracking-[0.08em] text-wine shadow-lg sm:bottom-[14%] sm:left-[2%] sm:h-24 sm:w-24 sm:border-[9px] sm:text-[8px] sm:tracking-[0.1em]">
            Feito à mão<br />com carinho<br />desde 2017
          </div>
        </div>
      </section>

      <section id="sobre" className="relative z-30 mx-auto grid w-[calc(100%-24px)] max-w-[1160px] overflow-hidden rounded-[30px] bg-cream shadow-[0_22px_60px_rgba(38,5,54,0.14)] sm:w-[calc(100%-32px)] sm:rounded-[42px] md:grid-cols-2 lg:-mt-4 lg:grid-cols-[0.95fr_1.05fr_0.9fr]">
        <PhotoPlaceholder label="Foto do ateliê · em breve" className="min-h-[260px] bg-sky sm:min-h-[300px] md:min-h-[330px] lg:min-h-[360px]" />

        <div className="flex flex-col justify-center px-7 py-10 sm:px-10">
          <p className="font-display text-[24px] leading-[0.95] text-magenta sm:text-[30px]">OI, EU SOU A SIL.</p>
          <h2 className="mt-2 font-display text-[27px] leading-[0.95] text-wine sm:text-[34px]">BORDO AFETO EM CADA DETALHE.</h2>
          <p className="mt-6 text-[15px] leading-[1.65] text-plum">Cada peça nasce de uma conversa, ganha forma entre linhas e tecidos e chega até você carregada de intenção. Mais do que personalizar, meu trabalho é guardar histórias.</p>
          <p className="mt-5 flex items-center gap-2 font-script text-[46px] leading-none text-wine">Sil <Heart className="h-5 w-5 text-magenta" strokeWidth={2} aria-hidden="true" /></p>
        </div>

        <div className="flex flex-col justify-center border-t border-plum/15 px-7 py-8 md:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0">
          {aboutItems.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-4 border-b border-plum/10 py-3 text-[14px] font-bold text-plum last:border-0">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-petal text-wine"><Icon size={16} strokeWidth={2} aria-hidden="true" /></span>
              {label}
            </div>
          ))}
        </div>
      </section>

      <section id="portfolio" className="relative mx-auto mt-6 w-[calc(100%-24px)] max-w-[1220px] overflow-hidden rounded-[30px] bg-plum px-4 py-8 text-cream sm:mt-8 sm:w-[calc(100%-32px)] sm:rounded-[44px] sm:px-9 sm:py-10">
        <Flower2 className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rotate-12 text-magenta" strokeWidth={1.4} aria-hidden="true" />
        <div className="relative z-10 mb-6 flex items-center justify-between gap-4">
          <h2 className="max-w-[240px] font-display text-[23px] leading-[0.95] tracking-[-0.04em] sm:max-w-none sm:text-[34px]">TRABALHOS SELECIONADOS</h2>
          <a href="#contato" className="hidden rounded-full border border-cream/60 px-5 py-2 text-[8px] font-bold uppercase tracking-[0.1em] sm:block">Ver todos</a>
        </div>

        <div className="relative z-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {projects.map((project) => (
            <article key={project.title} className="group rounded-[25px] bg-cream p-3 text-plum">
              <div className="px-2 pb-3 pt-1">
                <p className="text-[7px] font-bold uppercase tracking-[0.12em] text-wine">{project.category}</p>
                <h3 className="mt-1 font-display text-[20px] leading-none text-wine">{project.title}</h3>
              </div>
              <div className="relative">
                <PhotoPlaceholder label={project.label} className={`aspect-[4/5] rounded-[18px] ${project.tone}`} />
                <span className="absolute bottom-3 right-3"><ArrowButton label={`Abrir ${project.title}`} /></span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="servicos" className="relative mx-auto mt-6 grid w-[calc(100%-24px)] max-w-[1220px] overflow-hidden rounded-[30px] bg-orchid/70 sm:mt-8 sm:w-[calc(100%-32px)] sm:rounded-[44px] lg:grid-cols-[1.08fr_0.92fr]">
        <div className="px-5 py-10 sm:px-10 sm:py-12 lg:px-12">
          <h2 className="font-display text-[27px] leading-none text-wine sm:text-[38px]">SERVIÇOS DA MARCA</h2>
          <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {services.map(({ icon: Icon, title, description }) => (
              <article key={title} className="grid min-w-0 grid-cols-[40px_1fr] gap-3 sm:grid-cols-[44px_1fr]">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-magenta text-cream sm:h-11 sm:w-11"><Icon size={19} strokeWidth={2} aria-hidden="true" /></span>
                <div>
                  <h3 className="text-[14px] font-bold text-plum">{title}</h3>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-plum/85">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div id="experiencia" className="relative bg-petal px-5 py-10 sm:px-10 sm:py-12 lg:px-12">
          <Flower2 className="pointer-events-none absolute -bottom-12 -right-10 h-40 w-40 rotate-12 text-magenta opacity-25" strokeWidth={1.3} aria-hidden="true" />
          <h2 className="relative z-10 font-display text-[27px] leading-[0.95] text-magenta sm:text-[38px]">EXPERIÊNCIA<br />EM NÚMEROS</h2>
          <div className="relative z-10 mt-8 grid grid-cols-2 gap-3">
            {[
              ["8+", "anos bordando", "bg-cream"],
              ["500+", "peças criadas", "bg-lilac"],
              ["100%", "feito com carinho", "bg-sky"],
              ["∞", "histórias possíveis", "bg-lime"],
            ].map(([number, label, color]) => (
              <div key={label} className={`min-w-0 rounded-[18px] p-4 text-center text-plum sm:rounded-[22px] sm:p-5 ${color}`}>
                <strong className="font-display text-[29px] leading-none text-wine sm:text-[42px]">{number}</strong>
                <p className="mt-2 text-[8px] font-bold uppercase tracking-[0.08em]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-[1220px] px-4 py-12 sm:px-10 sm:py-16">
        <Waves className="pointer-events-none absolute -left-2 top-6 h-20 w-20 text-lime opacity-60" strokeWidth={1.3} aria-hidden="true" />
        <div className="relative z-10 flex items-center gap-3">
          <h2 className="font-display text-[25px] leading-none text-wine sm:text-[36px]">CARINHO DE CLIENTE</h2>
          <Heart className="h-6 w-6 fill-magenta text-magenta" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div className="relative z-10 mt-7 grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial.name} className="rounded-[25px] bg-petal/80 p-7 text-plum">
              <MessageCircleHeart className="h-7 w-7 text-magenta" strokeWidth={1.8} aria-hidden="true" />
              <p className="mt-2 text-[14px] leading-[1.6]">{testimonial.quote}</p>
              <footer className="mt-5 text-[10px] font-bold uppercase tracking-[0.08em] text-wine">{testimonial.name}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <footer id="contato" className="relative mx-auto mb-3 w-[calc(100%-24px)] max-w-[1220px] overflow-hidden rounded-[30px] bg-wine px-5 py-9 text-cream sm:mb-5 sm:w-[calc(100%-32px)] sm:rounded-[44px] sm:px-10 sm:py-10 lg:px-14">
        <Flower2 className="pointer-events-none absolute -bottom-10 -right-8 h-40 w-40 rotate-12 text-lime" strokeWidth={1.3} aria-hidden="true" />
        <Asterisk className="pointer-events-none absolute -left-8 bottom-6 h-28 w-28 rotate-12 text-magenta" strokeWidth={1.4} aria-hidden="true" />
        <div className="relative z-10 grid items-end gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <h2 className="footer-title font-display leading-[0.84] tracking-[-0.05em]">VAMOS BORDAR</h2>
            <p className="footer-script -mt-1 font-script leading-none text-lilac">algo inesquecível</p>
            <div className="mt-7 flex min-w-0 flex-col gap-3 text-[8px] font-bold uppercase tracking-[0.06em] sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-x-7 sm:text-[9px] sm:tracking-[0.08em]">
              <a href="mailto:contato@bordadosdasil.com.br" className="flex items-center gap-2 break-all sm:break-normal"><Mail size={15} strokeWidth={2} aria-hidden="true" /> contato@bordadosdasil.com.br</a>
              <a href="#instagram" className="flex items-center gap-2"><AtSign size={15} strokeWidth={2} aria-hidden="true" /> @bordadosdasilcuritiba</a>
              <span className="flex items-center gap-2"><MapPin size={15} strokeWidth={2} aria-hidden="true" /> Curitiba · PR</span>
            </div>
          </div>
          <div className="rounded-[24px] bg-magenta p-5 sm:rounded-[28px] sm:p-7">
            <p className="font-display text-[18px] leading-none sm:text-[21px]">TEM UMA IDEIA EM MENTE?</p>
            <p className="mt-3 text-[14px] leading-[1.6] text-cream/90">Conte para a Sil o que você imagina e receba uma proposta feita para o seu momento.</p>
            <a href="https://wa.me/55" className="mt-6 inline-flex items-center gap-4 rounded-full bg-lime px-5 py-3 text-[9px] font-bold uppercase tracking-[0.08em] text-plum">
              Fale com a Sil <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
