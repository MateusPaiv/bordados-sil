const placeholderLabels = {
  heroTop: "Foto vertical · em breve",
  heroMain: "Foto principal · em breve",
  stripOne: "Foto 03 · em breve",
  stripTwo: "Foto 04 · em breve",
  stripThree: "Foto 05 · em breve",
  caseStudy: "Foto do trabalho · em breve",
  aboutOne: "Foto da equipe · em breve",
  aboutTwo: "Foto do ateliê · em breve",
  aboutThree: "Foto de detalhe · em breve",
  aboutFour: "Foto de produto · em breve",
  aboutFive: "Foto 10 · em breve",
  aboutSix: "Foto 11 · em breve",
};

function PhotoPlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`photo-placeholder relative grid place-items-center overflow-hidden border-[1.5px] border-plum/60 bg-petal ${className}`}
      aria-label={label}
    >
      <div className="relative z-10 border border-plum/60 bg-cream/90 px-3 py-2 text-center text-[8px] font-bold uppercase tracking-[0.14em] text-plum">
        {label}
      </div>
    </div>
  );
}

function SewingMachineMark({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-block h-7 w-10 ${className}`} aria-hidden="true">
      <i className="absolute bottom-0 left-0 h-1.5 w-10 rounded-full bg-current" />
      <i className="absolute bottom-1.5 left-1 h-2.5 w-7 border-x-[3px] border-b-[3px] border-current" />
      <i className="absolute left-1 top-2 h-4 w-5 rounded-tl-lg border-l-[3px] border-t-[3px] border-current" />
      <i className="absolute left-5 top-2 h-3 w-3 rounded-full border-[3px] border-current" />
      <i className="absolute right-0 top-0 h-4 w-1 rounded-full bg-current" />
    </span>
  );
}

function Arrow({ direction = "left" }: { direction?: "left" | "right" }) {
  return <span aria-hidden="true" className="text-3xl font-light">{direction === "left" ? "←" : "→"}</span>;
}

export default function Home() {
  return (
    <main className="min-h-screen bg-orchid px-0 py-0 text-ink sm:px-8 sm:py-7 lg:px-12">
      <div className="mx-auto max-w-[1040px] overflow-hidden bg-cream shadow-[0_20px_70px_rgba(38,5,54,0.24)]">
        <div className="flex h-8 items-center justify-center bg-lime px-4 text-center text-[8px] font-bold tracking-[0.16em] text-plum sm:text-[9px]">
          AGENDA ABERTA PARA ENCOMENDAS PERSONALIZADAS
        </div>

        <header className="flex min-h-[72px] items-center justify-between gap-5 px-5 py-3 sm:px-7">
          <a href="#inicio" className="flex items-center gap-2.5 text-wine" aria-label="Bordados da Sil - início">
            <SewingMachineMark className="text-lime" />
            <span className="whitespace-nowrap text-[26px] font-bold leading-none tracking-[-0.07em] sm:text-[34px]">bordados da sil</span>
          </a>
          <nav className="hidden items-center gap-8 font-editorial text-[15px] text-ink md:flex" aria-label="Navegação principal">
            <a href="#servicos" className="transition-colors hover:text-wine">Serviços</a>
            <a href="#sobre" className="transition-colors hover:text-wine">Sobre nós</a>
            <a href="#portfolio" className="transition-colors hover:text-wine">Portfólio</a>
            <a href="#instagram" aria-label="Instagram" className="grid h-5 w-5 place-items-center rounded-[6px] border-2 border-wine text-[9px] text-wine">●</a>
            <a href="#contato" className="border border-plum bg-lime px-4 py-2 text-[8px] font-bold tracking-[0.12em] text-plum transition-transform hover:-translate-y-0.5">FALE CONOSCO</a>
          </nav>
          <a href="#contato" className="border border-plum bg-lime px-3 py-2 text-[8px] font-bold tracking-[0.12em] text-plum md:hidden">CONTATO</a>
        </header>

        <section id="inicio" className="relative min-h-[570px] overflow-hidden px-6 pb-16 pt-16 sm:px-16 md:min-h-[610px] md:px-20 md:pt-20">
          <div className="relative z-10 max-w-[510px]">
            <h1 className="font-script text-[69px] leading-[0.69] text-wine sm:text-[96px] md:text-[112px]">
              bordados<br />
              feitos com<br />
              amor
            </h1>
            <div className="mt-10 max-w-[265px]">
              <p className="mb-1 text-[9px] font-bold tracking-[0.15em] text-plum">BORDADOS DA SIL · CURITIBA</p>
              <p className="text-[11px] leading-[1.45] text-ink">Peças personalizadas para transformar momentos especiais em lembranças para a vida inteira.</p>
              <a href="#contato" className="mt-5 inline-block border border-plum bg-lime px-4 py-2 text-[8px] font-bold tracking-[0.13em] text-plum">FAÇA SUA ENCOMENDA</a>
            </div>
          </div>

          <div className="absolute bottom-14 left-[37%] z-20 hidden h-[82px] w-[82px] rotate-[-10deg] place-items-center rounded-full border-[5px] border-cream bg-wine text-center text-[7px] font-bold leading-[1.4] tracking-[0.13em] text-cream outline outline-1 outline-wine md:grid">
            FEITO À MÃO<br />COM CARINHO<br />DESDE 2017
          </div>

          <div className="relative mx-auto mt-8 h-[380px] w-full max-w-[470px] sm:absolute sm:bottom-12 sm:right-8 sm:mt-0 md:right-10 lg:right-16">
            <span className="absolute left-4 top-3 z-30 rotate-[14deg] text-[51px] font-bold leading-none text-lilac [text-shadow:2px_2px_0_#B8D65B]">ϟ</span>
            <div className="absolute left-[19%] top-0 z-10 w-[155px] rotate-[-5deg] bg-cream p-2 pb-8 shadow-[8px_9px_0_rgba(38,5,54,0.18)]">
              <PhotoPlaceholder label={placeholderLabels.heroTop} className="h-[156px]" />
            </div>
            <div className="absolute bottom-4 left-0 z-20 h-[182px] w-[298px] rotate-[-8deg] rounded-[7px] border-[6px] border-[#bab7b5] bg-[#e4e2e0] p-6 pr-14 shadow-[9px_10px_0_rgba(38,5,54,0.16)] before:absolute before:right-1 before:top-7 before:h-[76px] before:w-[48px] before:rounded-full before:border-4 before:border-[#a8a6a4]">
              <PhotoPlaceholder label={placeholderLabels.heroMain} className="h-full bg-sky" />
              <span className="absolute bottom-3 right-4 text-2xl text-wine">✿</span>
            </div>
            <div className="absolute right-3 top-[84px] z-30 w-[101px] rotate-[10deg] bg-cream p-1.5 shadow-[7px_8px_0_rgba(38,5,54,0.18)]">
              <PhotoPlaceholder label={placeholderLabels.stripOne} className="mb-1.5 h-[77px]" />
              <PhotoPlaceholder label={placeholderLabels.stripTwo} className="mb-1.5 h-[77px]" />
              <PhotoPlaceholder label={placeholderLabels.stripThree} className="h-[77px]" />
            </div>
            <span className="absolute bottom-0 left-[61%] z-30 rotate-[14deg] font-script text-[104px] leading-none text-lilac">⌁</span>
            <span className="absolute bottom-12 right-0 z-30 -rotate-[22deg] font-script text-[86px] leading-none text-wine">⌇</span>
          </div>
        </section>

        <div className="overflow-hidden whitespace-nowrap bg-sky py-2 text-[15px] text-plum sm:text-[17px] font-editorial">
          <span className="inline-block animate-[marquee_24s_linear_infinite]">Enxovais personalizados&nbsp; / &nbsp;Toalhas bordadas&nbsp; / &nbsp;Kits de bebê&nbsp; / &nbsp;Batizados&nbsp; / &nbsp;Lembranças especiais&nbsp; / &nbsp;Enxovais personalizados&nbsp; / &nbsp;Toalhas bordadas&nbsp; / &nbsp;Kits de bebê&nbsp; / &nbsp;</span>
        </div>

        <section id="portfolio" className="relative overflow-hidden bg-wine px-6 py-10 text-cream sm:px-10 sm:py-12">
          <div className="mb-8 text-center">
            <p className="text-[8px] font-bold tracking-[0.16em]">ESTE É O NOSSO ATELIÊ</p>
            <h2 className="mx-auto mt-3 max-w-[600px] font-editorial text-[28px] leading-[1.05] sm:text-[34px]">Bordamos histórias com <em className="text-lime">cuidado</em> e <em className="text-lilac">carinho.</em></h2>
          </div>

          <div className="mx-auto grid max-w-[720px] items-center gap-0 md:grid-cols-[280px_1fr]">
            <div className="relative mx-auto w-[230px] bg-cream px-3 pb-5 pt-7 text-plum [clip-path:polygon(0_2%,3%_0,6%_2%,9%_0,12%_2%,15%_0,18%_2%,21%_0,24%_2%,27%_0,30%_2%,33%_0,36%_2%,39%_0,42%_2%,45%_0,48%_2%,51%_0,54%_2%,57%_0,60%_2%,63%_0,66%_2%,69%_0,72%_2%,75%_0,78%_2%,81%_0,84%_2%,87%_0,90%_2%,93%_0,96%_2%,100%_0,100%_100%,0_100%)] md:mx-0">
              <PhotoPlaceholder label={placeholderLabels.caseStudy} className="h-[290px] rounded-[29px] bg-lilac" />
              <span className="absolute -top-5 left-6 -rotate-12 text-4xl">📷</span>
              <span className="absolute bottom-6 -right-5 rotate-[-7deg] bg-lime px-2 py-1 font-script text-[22px] leading-none text-plum">feito à mão</span>
            </div>
            <article className="bg-cream px-7 py-7 text-plum sm:px-10 md:min-h-[324px]">
              <p className="inline bg-petal px-2 py-1 font-editorial text-[17px]">Peças em destaque</p>
              <h3 className="mt-4 border-b border-dashed border-plum/60 pb-2 font-script text-[45px] leading-none">enxoval especial</h3>
              <p className="mt-4 max-w-[410px] text-[10px] leading-[1.5]">Bordados personalizados criados para acompanhar os primeiros capítulos de uma história. Cada peça é feita sob encomenda, com acabamento delicado e atenção ao que importa para você.</p>
              <h4 className="mt-6 border-b border-dashed border-plum/60 pb-2 font-script text-[28px] leading-none">bordado personalizado</h4>
              <p className="mt-1 text-[8px] font-bold tracking-[0.12em]">SERVIÇOS</p>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[8px] text-plum">
                <div className="rounded-lg bg-petal px-2 py-3"><b className="block text-lg font-normal">∞</b>DETALHES</div>
                <div className="rounded-lg bg-lilac px-2 py-3"><b className="block text-lg font-normal">100%</b>ÚNICO</div>
                <div className="rounded-lg bg-sky px-2 py-3"><b className="block text-lg font-normal">2017</b>DESDE</div>
              </div>
              <a href="#contato" className="mx-auto mt-5 block w-max border border-plum bg-lime px-3 py-1.5 text-[7px] font-bold tracking-[0.1em]">VER PORTFÓLIO</a>
            </article>
          </div>
          <button aria-label="Anterior" className="absolute left-5 top-1/2 hidden -translate-y-1/2 text-cream lg:block"><Arrow /></button>
          <button aria-label="Próximo" className="absolute right-5 top-1/2 hidden -translate-y-1/2 text-cream lg:block"><Arrow direction="right" /></button>
        </section>

        <section id="servicos" className="bg-cream px-6 py-14 sm:px-10">
          <h2 className="mb-7 text-center font-script text-[46px] leading-none text-plum">formas de bordar com a gente</h2>
          <div className="mx-auto grid max-w-[760px] gap-4 md:grid-cols-3">
            <article className="rounded-[24px] border-2 border-plum/60 bg-petal px-7 py-8 text-center">
              <span className="text-[34px]">🧸</span>
              <h3 className="mt-5 text-[12px] font-bold tracking-[0.1em]">BORDADOS INFANTIS</h3>
              <p className="mx-auto mt-3 max-w-[175px] text-[10px] leading-[1.4]">Enxovais e peças cheias de delicadeza para os pequenos.</p>
              <a href="#contato" className="mt-5 inline-block border border-plum px-3 py-1.5 text-[7px] font-bold tracking-[0.11em]">ENCOMENDAR</a>
            </article>
            <article className="rounded-[24px] border-2 border-plum/60 bg-sky px-7 py-8 text-center [clip-path:polygon(7%_0,93%_0,100%_7%,97%_17%,100%_27%,97%_37%,100%_47%,97%_57%,100%_67%,97%_77%,100%_87%,93%_100%,7%_100%,0_93%,3%_83%,0_73%,3%_63%,0_53%,3%_43%,0_33%,3%_23%,0_13%)]">
              <span className="text-[34px]">🧵</span>
              <h3 className="mt-5 text-[12px] font-bold tracking-[0.1em]">PEÇAS PERSONALIZADAS</h3>
              <p className="mx-auto mt-3 max-w-[175px] text-[10px] leading-[1.4]">Bordados pensados para a sua ideia e o seu momento.</p>
              <a href="#contato" className="mt-5 inline-block border border-plum px-3 py-1.5 text-[7px] font-bold tracking-[0.11em]">ENCOMENDAR</a>
            </article>
            <article className="rounded-[24px] border-2 border-plum/60 bg-lime px-7 py-8 text-center">
              <span className="text-[34px]">🎁</span>
              <h3 className="mt-5 text-[12px] font-bold tracking-[0.1em]">KITS ESPECIAIS</h3>
              <p className="mx-auto mt-3 max-w-[175px] text-[10px] leading-[1.4]">Presentes e lembranças feitos para marcar ocasiões únicas.</p>
              <a href="#contato" className="mt-5 inline-block border border-plum px-3 py-1.5 text-[7px] font-bold tracking-[0.11em]">ENCOMENDAR</a>
            </article>
          </div>
        </section>

        <section id="sobre" className="border-t border-plum/60 bg-cream md:grid md:grid-cols-2">
          <div className="flex min-h-[440px] flex-col items-center justify-center px-8 py-14 text-center sm:px-16">
            <div className="mb-3 rounded-full bg-lilac px-3 py-2 font-script text-[22px] leading-none text-wine">bordados da sil</div>
            <p className="font-script text-[30px] leading-none text-wine">feito com amor<br />em Curitiba</p>
            <h2 className="mt-6 font-editorial text-[29px] leading-[1.03] text-plum">Do nosso ateliê<br />para a sua história</h2>
            <p className="mt-5 max-w-[270px] text-[10px] leading-[1.55]">Desde 2017, a Sil transforma linhas e tecidos em peças únicas. Cada encomenda nasce de uma conversa e ganha forma com o cuidado que só o trabalho manual tem.</p>
            <a href="#contato" className="mt-6 border border-plum bg-lime px-4 py-2 text-[8px] font-bold tracking-[0.12em] text-plum">CONHEÇA A SIL</a>
          </div>
          <div className="grid min-h-[440px] grid-cols-3 gap-[2px] bg-plum/60">
            <PhotoPlaceholder label={placeholderLabels.aboutOne} className="h-[170px] bg-petal" />
            <PhotoPlaceholder label={placeholderLabels.aboutTwo} className="h-[170px] bg-sky" />
            <PhotoPlaceholder label={placeholderLabels.aboutThree} className="h-[170px] bg-lilac" />
            <PhotoPlaceholder label={placeholderLabels.aboutFour} className="h-[170px] bg-lime" />
            <PhotoPlaceholder label={placeholderLabels.aboutFive} className="h-[170px] bg-petal" />
            <PhotoPlaceholder label={placeholderLabels.aboutSix} className="h-[170px] bg-sky" />
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 bg-plum px-5 py-5 text-center font-editorial text-[14px] text-cream/90 sm:gap-x-10 sm:text-[16px]">
          <span>enxovais</span><span>toalhas</span><span>batizados</span><span>lembranças</span><span>presentes</span>
        </div>

        <section id="contato" className="relative overflow-hidden bg-magenta px-9 py-14 text-center text-cream sm:px-16">
          <p className="text-[8px] font-bold tracking-[0.17em]">CARINHO DE QUEM JÁ RECEBEU</p>
          <blockquote className="mx-auto mt-5 max-w-[570px] font-editorial text-[27px] leading-[1.08] sm:text-[33px]">“Fiquei emocionada quando vi a peça pronta. Cada detalhe estava ainda mais bonito do que eu imaginei.”</blockquote>
          <p className="mt-4 font-script text-[24px] text-lilac">— cliente Bordados da Sil</p>
          <button aria-label="Depoimento anterior" className="absolute left-5 top-1/2 hidden -translate-y-1/2 sm:block"><Arrow /></button>
          <button aria-label="Próximo depoimento" className="absolute right-5 top-1/2 hidden -translate-y-1/2 sm:block"><Arrow direction="right" /></button>
          <span className="absolute bottom-4 left-[18%] text-3xl text-lime">✦</span>
          <span className="absolute right-[18%] top-5 text-3xl text-lilac">✿</span>
        </section>

        <footer id="instagram" className="flex flex-col items-center justify-between gap-3 bg-plum px-7 py-7 text-center text-cream sm:flex-row sm:text-left">
          <div>
            <div className="flex items-center justify-center gap-2 sm:justify-start"><SewingMachineMark className="text-lime" /><span className="text-[24px] font-bold tracking-[-0.06em]">bordados da sil</span></div>
            <p className="mt-2 text-[9px] text-cream/75">Bordados personalizados feitos com muito amor e carinho.</p>
          </div>
          <a href="#inicio" className="border border-lime px-4 py-2 text-[8px] font-bold tracking-[0.12em] text-lime">VOLTAR AO TOPO</a>
        </footer>
      </div>
    </main>
  );
}
