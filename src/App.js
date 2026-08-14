import './App.css';
import ListPlayers from './Components/ListPlayers';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-brand">
          <div className="app-logo">⚽</div>
          <div>
            <h1 className="app-title">CheckProps</h1>
            <p className="app-subtitle">Scout the world's best talent</p>
          </div>
        </div>
        <span className="app-header-tag">Player Database</span>
      </header>

      <ListPlayers />
    </div>
  );
}

export default App;
