import './App.css'

function App() {
  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Digitale vaardigheden & AI-geletterdheid</h1>
          <p className="subtitle">Kerninzichten uit De Staat van de Ouder 2026 voor beleid binnen DaCapo College</p>
          <p className="intro">
            Deze pagina bundelt de belangrijkste inzichten uit het rapport De Staat van de Ouder 2026. De videopresentatie is bedoeld als compacte samenvatting voor schoolleiders en MT, met aandacht voor digitale vaardigheden, AI, telefoongebruik en de samenwerking tussen ouders, leerlingen en school.
          </p>
        </div>
      </section>

      {/* Video Section */}
      <section className="video-section">
        <div className="container">
          <h2>Bekijk de korte samenvatting</h2>
          <div className="video-wrapper">
            <video
              width="100%"
              height="auto"
              controls
              preload="metadata"
            >
              <source src="/video/De_Staat_van_de_Ouder_2026.mp4" type="video/mp4" />
              Je browser ondersteunt geen HTML5 video. Download het bestand of gebruik een recente browser.
            </video>
          </div>
          <p className="video-description">
            De video vat de belangrijkste bevindingen en beleidsmatige aandachtspunten samen in enkele minuten.
          </p>
        </div>
      </section>

      {/* Core Message */}
      <section className="core-message">
        <div className="container">
          <div className="message-card">
            <p>
              Digitalisering vraagt niet om losse maatregelen, maar om een samenhangende visie. Leerlingen hebben structurele begeleiding nodig om veilig, kritisch en bewust om te gaan met technologie.
            </p>
          </div>
        </div>
      </section>

      {/* Three Themes */}
      <section className="themes">
        <div className="container">
          <div className="themes-grid">
            <div className="theme-card">
              <h3>Digitale vaardigheden</h3>
              <p>
                Ouders zien dat kinderen vaak handig zijn met apparaten, maar dat dit niet automatisch betekent dat zij digitaal vaardig zijn. Kritisch zoeken, privacy, online veiligheid, nepnieuws en digitale zelfredzaamheid vragen structurele aandacht.
              </p>
            </div>

            <div className="theme-card">
              <h3>AI-geletterdheid</h3>
              <p>
                AI hoeft niet simpelweg verboden te worden. Leerlingen, medewerkers en schoolleiders moeten leren hoe je AI verantwoord, kritisch en effectief gebruikt.
              </p>
            </div>

            <div className="theme-card">
              <h3>Technologiebeleid</h3>
              <p>
                Telefoonbeleid, laptopgebruik, sociale media en leerlingvolgsystemen vragen om duidelijke afspraken én pedagogische begeleiding. Het gaat niet alleen om toestaan of verbieden, maar om leren omgaan met technologie.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Questions */}
      <section className="policy-questions">
        <div className="container">
          <h2>Vragen voor kort- en langetermijnbeleid</h2>
          <ul className="questions-list">
            <li>Staat digitale geletterdheid structureel genoeg op het rooster?</li>
            <li>Is er een doorlopende leerlijn digitale vaardigheden voor leerlingen?</li>
            <li>Hebben collega's voldoende kennis en vertrouwen om AI verantwoord te gebruiken?</li>
            <li>Is er helder beleid rond AI-gebruik door leerlingen en personeel?</li>
            <li>Sluit het telefoonbeleid aan bij pedagogische doelen?</li>
            <li>Worden ouders voldoende meegenomen in digitaal beleid?</li>
            <li>Hoe bereiden we brugklasleerlingen van nu voor op een werkvloer die door AI en technologie sterk verandert?</li>
          </ul>
        </div>
      </section>

      {/* Report Link */}
      <section className="report-section">
        <div className="container">
          <div className="report-card">
            <p>Wil je het volledige rapport inzien?</p>
            <a
              href="https://oudersenonderwijs.nl/wp-content/uploads/2026/04/De-Staat-van-de-Ouder-2026-plat1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="report-button"
            >
              Lees het volledige rapport
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Samenvatting en videopresentatie voor intern gebruik binnen DaCapo College.</p>
      </footer>
    </div>
  )
}

export default App
