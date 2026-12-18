import { useState, lazy, Suspense } from "react";

// A cena 3D (three.js) fica num arquivo separado: o texto aparece antes e a coluna entra quando carregar
const Scene = lazy(() => import("./Scene.jsx"));
import { WA, MAPA_EMBED, MAPA_LINK, GRUPOS, ETAPAS, ESTRUTURA, HORARIOS, FOTOS } from "./data.js";

const Logo = () => (
  <svg width="28" height="28" viewBox="0 0 34 34" fill="none" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
    <path d="M13 4H8a4 4 0 0 0-4 4v3h13" stroke="#2f73b5" />
    <path d="M21 30h5a4 4 0 0 0 4-4v-3H17" stroke="#8dc63f" />
  </svg>
);

const WaIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

function Foto({ f, lado }) {
  return (
    <figure className={"foto " + lado}>
      <div className="foto-moldura">
        <img src={f.src} alt={f.alt} loading="lazy" decoding="async" />
        <figcaption className="glass chip">{f.legenda}</figcaption>
      </div>
    </figure>
  );
}

function Contato() {
  const [f, setF] = useState({ nome: "", telefone: "", mensagem: "" });
  const [st, setSt] = useState({ s: "idle" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function enviar(e) {
    e.preventDefault();
    setSt({ s: "load" });
    try {
      const r = await fetch("/api/contato", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const d = await r.json();
      setSt(r.ok ? { s: "ok", wa: d.whatsapp } : { s: "erro", m: d.erro });
    } catch { setSt({ s: "erro", m: "Não foi possível enviar. Chame no WhatsApp." }); }
  }
  if (st.s === "ok") return (
    <div className="glass form"><h3>Recebemos seu contato</h3><p>Vamos responder para o número informado. Se preferir, fale agora pelo WhatsApp.</p>
      <a className="btn" href={st.wa} target="_blank" rel="noreferrer">Abrir WhatsApp</a></div>
  );
  return (
    <form className="glass form" onSubmit={enviar}>
      <h3>Prefere que a gente ligue?</h3>
      <label>Nome<input value={f.nome} onChange={set("nome")} required autoComplete="name" /></label>
      <label>Telefone com DDD<input value={f.telefone} onChange={set("telefone")} required inputMode="tel" autoComplete="tel" /></label>
      <label>Como podemos ajudar?<textarea rows="3" value={f.mensagem} onChange={set("mensagem")} /></label>
      {st.s === "erro" && <p className="erro" role="alert">{st.m}</p>}
      <button className="btn" disabled={st.s === "load"}>{st.s === "load" ? "Enviando" : "Pedir contato"}</button>
    </form>
  );
}

export default function App() {
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="hero-bg" aria-hidden="true" />
      <Suspense fallback={<div className="scene" aria-hidden="true" />}>
        <Scene />
      </Suspense>
      <header className="top">
        <a className="brand" href="#inicio"><Logo /><span>São Camilo</span></a>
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
          <div className="col">
            <h2>O que tratamos</h2>
            {GRUPOS.map((g) => (
              <div key={g.t} className={"glass grupo " + g.c}>
                <h3>{g.t}</h3>
                <ul>{g.i.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="atendimento" className="sec left">
          <div className="col">
            <h2>Do primeiro contato à recuperação</h2>
            <ol className="etapas">
              {ETAPAS.map(([t, d], i) => (
                <li key={t}><span className="n">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
              ))}
            </ol>
          </div>
          <Foto f={FOTOS.atendimento} lado="dir" />
        </section>

        <section className="sec right">
          <Foto f={FOTOS.estrutura} lado="esq" />
          <div className="col">
            <h2>Um centro integrado de reabilitação</h2>
            <div className="estrutura">
              {ESTRUTURA.map(([t, d]) => (<div key={t} className="glass"><h3>{t}</h3><p>{d}</p></div>))}
            </div>
          </div>
        </section>

        <section id="contato" className="sec both">
          <div className="col">
            <h2>Venha nos visitar</h2>
            <p>Rua Inácio Karpinski, 495, Sala 2<br />Bonsucesso, Guarapuava PR, 85055-050</p>
            <p><a href="tel:+5542991315802">(42) 99131-5802</a></p>
            <dl className="glass horas">{HORARIOS.map(([a, b]) => (<div key={a}><dt>{a}</dt><dd>{b}</dd></div>))}</dl>
            <Contato />
          </div>
          <div className="col mapa">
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
