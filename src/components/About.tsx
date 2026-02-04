import '../designs/About.css';

function About() {
  return (
    <div className="about">
      <div className="about-card">
        <h1>🌍 About World Clock</h1>
        
        <section className="about-section">
          <h2>What is this app?</h2>
          <p>
            World Clock is a simple and elegant application that allows you to view 
            the current local time in 10 of the world's most popular cities. Whether 
            you're planning an international call, coordinating with colleagues across 
            the globe, or just curious about what time it is in Tokyo, this app has 
            you covered.
          </p>
        </section>

        <section className="about-section">
          <h2>Features</h2>
          <ul>
            <li>View local times for 10 major cities around the world</li>
            <li>Click on any city to see detailed time information</li>
            <li>View full timezone (IANA) information</li>
            <li>Automatic time updates</li>
            <li>Responsive design for all devices</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>How to use</h2>
          <ol>
            <li>Browse the home page to see all cities and their current times</li>
            <li>Click on any city card to view detailed information</li>
            <li>Use the "Back to Home" button to return to the main page</li>
          </ol>
        </section>

        <section className="about-section credits">
          <h2>Credits</h2>
          <p>
            This application uses the <strong>WorldTimeAPI</strong> to fetch accurate 
            timezone and time data.
          </p>
          <div className="api-credit">
            <span className="api-name">🔗 WorldTimeAPI</span>
            <a 
              href="https://worldtimeapi.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="api-link"
            >
              https://worldtimeapi.org
            </a>
          </div>
          <p className="api-description">
            WorldTimeAPI is a simple API that returns the local time for a given 
            timezone. It's free to use and doesn't require any authentication.
          </p>
        </section>

        <section className="about-section">
          <h2>Tech Stack</h2>
          <div className="tech-badges">
            <span className="badge">React</span>
            <span className="badge">TypeScript</span>
            <span className="badge">Vite</span>
            <span className="badge">React Router</span>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;
