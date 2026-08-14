const flagByNationality = {
  France: '🇫🇷',
  Egypt: '🇪🇬',
  Brazil: '🇧🇷',
  Norway: '🇳🇴',
  Spain: '🇪🇸',
};

const CardPlayer = ({ el }) => {
  const flag = flagByNationality[el.nationality] || '🏳️';

  return (
    <div className="player-card">
      <div className="player-card-media">
        <img src={el.image} alt={el.name} />
        <span className="player-jersey">#{el.jerseyNumber}</span>
        <div className="player-card-info">
          <p className="player-name">{el.name}</p>
          <p className="player-team">{el.team}</p>
        </div>
      </div>

      <div className="player-stats">
        <span className="player-chip">{flag} {el.nationality}</span>
        <span className="player-chip">🎂 {el.age} yrs</span>
      </div>
    </div>
  );
};

export default CardPlayer;
