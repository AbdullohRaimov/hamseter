import './App.css'

function App() {
  return (
    <div className="app">
      <div className="header-stats">
        <div className="stat-item">
          <span className="stat-label">Earn per tap</span>
          <span className="stat-value">
          <img src="/Coin.png" alt="Coin" className="coin-icon" />  +1</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Coins to level up</span>
          <span className="stat-value">0</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Profit per hour</span>
          <span className="stat-value">
            <img src="/Coin.png" alt="Coin" className="coin-icon" />  +1
          </span>
        </div>
      </div>

      <div className="coins-display2">
        <div className="coins-value2">
          <span className="coin-icon"><img src="/Coin.png" alt="Coin" className="coin-icon2" /> </span>
          <span>0</span>
        </div>
      </div>

      <div className="hamster-section">
        <div className="hamster-circle">
          <img src="/hamster.png" alt="Hamster" className="hamster-image" />
        </div>
      </div>

      <div className="energy-section">
        <div className="energy-info">
          <span className="energy-icon"><img src="/EnergyIcon.png" alt="Energy" className="coin-icon" /></span>
          <span className="energy-text">0 / 100</span>
        </div>
        <div className="energy-bar">
          <div className="energy-fill"></div>
        </div>
      </div>

      <div className="boost-button">
        <button className="btn-boost">Boost</button>
      </div>
      <div className="footer-nav">
        <button className="nav-item active">
          <span className="nav-icon"><img src="/ExchangeIcon.png" alt="Exchange" className="nav-icon-img" /></span>
          <span className="nav-label">Exchange</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon"><img src="/MineIcon.png" alt="Mine" className="nav-icon-img" /></span>
          <span className="nav-label">Mine</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon"><img src="/FriendsIcon.png" alt="Friends" className="nav-icon-img" /></span>
          <span className="nav-label">Friends</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon"><img src="/EarnIcon.png" alt="Earn" className="nav-icon-img" /></span>
          <span className="nav-label">Earn</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon"><img src="/AirdropIcon.png" alt="Airdrop" className="nav-icon-img" /></span>
          <span className="nav-label">Airdrop</span>
        </button>
      </div>
    </div>
  )
}

export default App
