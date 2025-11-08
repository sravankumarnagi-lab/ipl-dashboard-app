import './index.css'

const LatestMatch = ({latestMatchDetails}) => {
  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = latestMatchDetails

  return (
    <div className="latest-match-container">
      <div className="match-details-left">
        <p className="competing-team-name">{competingTeam}</p>{' '}
        {/* Changed from h2 to p */}
        <p className="match-date">{date}</p>
        <p className="match-venue">{venue}</p>
        <p className="match-result">{result}</p>
      </div>
      <div className="match-details-center">
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="latest-match-logo"
        />
      </div>
      <hr className="divider" />
      <div className="match-details-right">
        <p className="match-innings-heading">First Innings</p>
        <p className="match-innings-text">{firstInnings}</p>
        <p className="match-innings-heading">Second Innings</p>
        <p className="match-innings-text">{secondInnings}</p>
        <p className="match-innings-heading">Man of the Match</p>
        <p className="match-innings-text">{manOfTheMatch}</p>
        <p className="match-innings-heading">Umpires</p>
        <p className="match-innings-text">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
