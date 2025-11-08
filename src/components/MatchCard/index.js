import './index.css'

const MatchCard = ({matchDetails}) => {
  const {competingTeam, competingTeamLogo, matchStatus, result} = matchDetails

  const getMatchStatusClassName = () => {
    return matchStatus === 'Won' ? 'match-status-won' : 'match-status-lost'
  }

  return (
    <li className="match-card-item">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="competing-team-logo"
      />
      <p className="competing-team-name">{competingTeam}</p>
      <p className="match-result-text">{result}</p>
      <p className={`match-status ${getMatchStatusClassName()}`}>
        {matchStatus}
      </p>
    </li>
  )
}

export default MatchCard
