import { useState } from "react";
import Scene from "./Scene.jsx";
import { WA, MAPA_EMBED, MAPA_LINK, GRUPOS, ETAPAS, ESTRUTURA, HORARIOS, FOTOS } from "./data.js";

const Logo = () => (
  <svg width="34" height="34" viewBox="0 0 34 34" fill="none" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
    <path d="M13 4H8a4 4 0 0 0-4 4v3h13" stroke="#2f73b5" />
    <path d="M21 30h5a4 4 0 0 0 4-4v-3H17" stroke="#8dc63f" />
  </svg>
);

function Foto({ f, lado }) {
  return (
    <figure className={"foto " + lado}>
      <div className="foto-moldura">
        <img src={f.src} alt={f.alt} loading="lazy" decoding="async" />
      </div>
      <figcaption className="glass chip">{f.legenda}</figcaption>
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
      <div className="blobs" aria-hidden="true"><span /><span /><span /></div>
      <Scene />
      <header className="top">
        <a className="brand" href="#inicio"><Logo /><span>São Camilo</span></a>
        <nav className="nav" aria-label="Seções">
          <a href="#tratamentos">Tratamentos</a><a href="#atendimento">Atendimento</a><a href="#contato">Contato</a>
        </nav>
        <a className="btn small" href={WA} target="_blank" rel="noreferrer">Agendar</a>
      </header>

      <main>
        <section id="inicio" className="sec hero">
          <div className="col intro">
            <h1>Sua coluna em boas mãos, em Guarapuava.</h1>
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
        <div><strong>São Camilo Centro Integrado de Reabilitação</strong><br />Rua Inácio Karpinski, 495, Sala 2, Bonsucesso, Guarapuava PR</div>
        <div><a href="https://www.instagram.com/saocamilo.centro/" target="_blank" rel="noreferrer">@saocamilo.centro</a><br />
          <a href="https://www.instagram.com/quiropraxia_guarapuava/" target="_blank" rel="noreferrer">@quiropraxia_guarapuava</a></div>
      </footer>
      <a className="zap" href={WA} target="_blank" rel="noreferrer">WhatsApp</a>
    </>
  );
}
