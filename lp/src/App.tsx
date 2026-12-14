import './App.css'

function App() {
  return (
    <main>
      <header className="header">
        <a className="brand" href="#inicio" aria-label="Barbearia Studio - inicio">
          <span className="brand-mark">BS</span>
          <span>Barbearia Studio</span>
        </a>
        <nav aria-label="Navegacao principal">
          <a href="#servicos">Servicos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <p className="eyebrow">Estilo, cuidado e atitude</p>
          <h1>Seu visual em boas mãos.</h1>
          <p className="hero-text">
            Cortes modernos, barba alinhada e atendimento feito para você.
          </p>
          <a className="button" href="#contato">Agendar horário</a>
        </div>
        <div className="hero-card" aria-label="Horario de funcionamento">
          <span>Aberto hoje</span>
          <strong>09:00 — 20:00</strong>
          <small>Atendimento com hora marcada</small>
        </div>
      </section>

      <section className="section" id="servicos">
        <p className="eyebrow">O que fazemos</p>
        <h2>Nossos serviços</h2>
        <div className="services">
          <article>
            <span>01</span>
            <h3>Corte masculino</h3>
            <p>Estilo atual, acabamento preciso e orientação sobre cuidado.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Barba</h3>
            <p>Modelagem, alinhamento e acabamento com toalha quente.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Corte + barba</h3>
            <p>O combo completo para renovar o visual em uma única visita.</p>
          </article>
        </div>
      </section>

      <section className="section about" id="sobre">
        <div>
          <p className="eyebrow">Nossa essência</p>
          <h2>Tradição com um toque moderno.</h2>
        </div>
        <p>
          Um espaço para cuidar do visual com profissionalismo, conforto e
          atenção aos detalhes. Aqui, cada cliente recebe um atendimento
          personalizado.
        </p>
      </section>

      <section className="cta" id="contato">
        <div>
          <p className="eyebrow">Pronto para renovar o visual?</p>
          <h2>Agende seu horário</h2>
        </div>
        <a className="button button-light" href="https://wa.me/5500000000000">
          Falar no WhatsApp
        </a>
      </section>

      <footer>
        <p>Barbearia Studio</p>
        <p>Segunda a sábado • 09:00 às 20:00</p>
      </footer>
    </main>
  )
}

export default App
