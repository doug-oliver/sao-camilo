import { lazy, Suspense, useEffect, useState } from "react";

// A cena 3D (three.js) fica num arquivo separado: o texto aparece antes e a coluna entra quando carregar
const Scene = lazy(() => import("./Scene.jsx"));
import { WA, MAPA_EMBED, MAPA_LINK, GRUPOS, ETAPAS, ESTRUTURA, HORARIOS, FOTOS } from "./data.js";

const WaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

function Foto({ f, lado }) {
  return (
    <figure className={"foto " + lado} data-revela>
      <div className="foto-moldura">
        <img src={f.src} alt={f.alt} loading="lazy" decoding="async" />
        <figcaption className="glass chip">{f.legenda}</figcaption>
      </div>
    </figure>
  );
}

// O que tratamos: abas por grupo; o painel mostra só os tratamentos do grupo escolhido
function Tratamentos() {
  const [ativo, setAtivo] = useState(0);
  const teclas = (e) => {
    const passo = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    const n = (ativo + passo + GRUPOS.length) % GRUPOS.length;
    setAtivo(n);
    document.getElementById("aba-" + n)?.focus();
  };
  return (
    <div className="trat" data-revela style={{ "--i": 1 }}>
      <div className="abas" role="tablist" aria-label="Grupos de tratamento" onKeyDown={teclas}>
        {GRUPOS.map((x, i) => (
          <button key={x.t} id={"aba-" + i} role="tab" type="button" className={"aba " + x.c}
            aria-selected={i === ativo} aria-controls={"painel-" + i} tabIndex={i === ativo ? 0 : -1}
            onClick={() => setAtivo(i)}>{x.curto}</button>
        ))}
      </div>
      {/* Os três painéis ficam na página (o Google lê todos); só o ativo aparece */}
      {GRUPOS.map((g, i) => (
        <div key={g.t} id={"painel-" + i} role="tabpanel" aria-labelledby={"aba-" + i} className={"painel " + g.c} hidden={i !== ativo}>
          <h3>{g.t}<span>{g.i.length} tratamentos</span></h3>
          <ul>{g.i.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

// Revela os elementos marcados com data-revela quando entram na tela durante a rolagem
function useRevelar() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-revela]");
    const parado = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (parado || !("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("visivel"));
      return;
    }
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useRevelar();
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="hero-bg" aria-hidden="true" />
      <Suspense fallback={<div className="scene" aria-hidden="true" />}>
        <Scene />
      </Suspense>
      <header className="top">
        <a className="brand" href="#inicio"><img src="/logo.png" width="30" height="30" alt="" /><span>São Camilo</span></a>
        <nav className="nav" aria-label="Seções">
          <a href="#tratamentos">Tratamentos</a><a href="#atendimento">Atendimento</a><a href="#contato">Contato</a>
        </nav>
        <a className="btn-zap" href={WA} target="_blank" rel="noreferrer" aria-label="Falar pelo WhatsApp" title="Falar pelo WhatsApp"><WaIcon /></a>
      </header>

      <main>
        <section id="inicio" className="sec hero">
          <div className="col intro">
            <h1>Sua coluna em boas mãos.</h1>
            <p>Quiropraxia, fisioterapia e pilates no mesmo lugar. Atendimento de segunda a sábado, com agenda até as 21h.</p>
            <div className="ctas">
              <a className="btn" href={WA} target="_blank" rel="noreferrer">Agendar pelo WhatsApp</a>
              <a className="btn ghost" href="#tratamentos">Ver tratamentos</a>
            </div>
            <p className="selo"><span className="estrelas" aria-hidden="true">★★★★★</span><strong>4,9</strong> em 69 avaliações no Google</p>
          </div>
          <Foto f={FOTOS.inicio} lado="dir" />
        </section>

        <section id="tratamentos" className="sec right">
          <Foto f={FOTOS.tratamentos} lado="esq" />
          <div className="col menor">
            <h2 data-revela>O que tratamos</h2>
            <Tratamentos />
          </div>
        </section>

        <section id="atendimento" className="sec left">
          <div className="col menor">
            <h2 data-revela>Do primeiro contato à recuperação</h2>
            <ol className="etapas">
              {ETAPAS.map(([t, d], i) => (
                <li key={t} data-revela style={{ "--i": i + 1 }}><span className="n">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
              ))}
            </ol>
          </div>
          <Foto f={FOTOS.atendimento} lado="dir" />
        </section>

        <section className="sec right">
          <Foto f={FOTOS.estrutura} lado="esq" />
          <div className="col menor">
            <h2 data-revela>Um centro integrado de reabilitação</h2>
            <div className="estrutura">
              {ESTRUTURA.map(([t, d], i) => (<div key={t} className="glass" data-revela style={{ "--i": i + 1 }}><h3>{t}</h3><p>{d}</p></div>))}
            </div>
          </div>
        </section>

        <section id="contato" className="sec both">
          <div className="col menor">
            <h2 data-revela>Venha nos visitar</h2>
            <p data-revela style={{ "--i": 1 }}>Rua Inácio Karpinski, 495, Sala 2<br />Bonsucesso, Guarapuava PR, 85055-050</p>
            <p data-revela style={{ "--i": 2 }}><a href="tel:+5542991315802">(42) 99131-5802</a></p>
            <dl className="glass horas" data-revela style={{ "--i": 3 }}>{HORARIOS.map(([a, b]) => (<div key={a}><dt>{a}</dt><dd>{b}</dd></div>))}</dl>
          </div>
          <div className="col mapa" data-revela style={{ "--i": 2 }}>
            <iframe title="Mapa da clínica São Camilo" loading="lazy" src={MAPA_EMBED} />
            <a className="btn ghost" href={MAPA_LINK} target="_blank" rel="noreferrer">Abrir rota no Google Maps</a>
          </div>
        </section>
      </main>

      <footer>
        <div><strong>São Camilo Centro Integrado de Reabilitação</strong> · Rua Inácio Karpinski, 495, Sala 2, Bonsucesso, Guarapuava PR</div>
        <div><a href="https://www.instagram.com/saocamilo.centro/" target="_blank" rel="noreferrer">@saocamilo.centro</a> · <a href="https://www.instagram.com/quiropraxia_guarapuava/" target="_blank" rel="noreferrer">@quiropraxia_guarapuava</a></div>
      </footer>
      <a className="flutuante" href={WA} target="_blank" rel="noreferrer"><span>Agendar</span></a>
    </>
  );
}
