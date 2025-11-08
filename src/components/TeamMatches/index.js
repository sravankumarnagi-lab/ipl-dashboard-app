import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

const TeamMatches = () => {
  const [teamMatches, setTeamMatches] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const {id} = useParams()

  useEffect(() => {
    const fetchTeamMatches = async () => {
      const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
      const data = await response.json()

      const formattedData = {
        teamBannerUrl: data.team_banner_url,
        latestMatchDetails: {
          id: data.latest_match_details.id,
          date: data.latest_match_details.date,
          venue: data.latest_match_details.venue,
          result: data.latest_match_details.result,
          manOfTheMatch: data.latest_match_details.man_of_the_match,
          competingTeam: data.latest_match_details.competing_team,
          competingTeamLogo: data.latest_match_details.competing_team_logo,
          firstInnings: data.latest_match_details.first_innings,
          secondInnings: data.latest_match_details.second_innings,
          matchStatus: data.latest_match_details.match_status,
          umpires: data.latest_match_details.umpires,
        },
        recentMatches: data.recent_matches.map(eachMatch => ({
          id: eachMatch.id,
          date: eachMatch.date,
          venue: eachMatch.venue,
          result: eachMatch.result,
          manOfTheMatch: eachMatch.man_of_the_match,
          competingTeam: eachMatch.competing_team,
          competingTeamLogo: eachMatch.competing_team_logo,
          matchStatus: eachMatch.match_status,
        })),
      }

      setTeamMatches(formattedData)
      setIsLoading(false)
    }
    fetchTeamMatches()
  }, [id])

  const {teamBannerUrl, latestMatchDetails, recentMatches} = teamMatches

  return (
    <div className={`team-matches-container ${id.toLowerCase()}`}>
      {isLoading ? (
        <div testid="loader">
          <Loader type="Oval" color="#ffffff" height={50} width={50} />
        </div>
      ) : (
        <>
          <img
            src={teamBannerUrl}
            alt="team banner"
            className="team-banner-img"
          />
          <h1 className="latest-match-heading">Latest Matches</h1>
          <LatestMatch latestMatchDetails={latestMatchDetails} />
          <ul className="recent-matches-list">
            {recentMatches.map(match => (
              <MatchCard key={match.id} matchDetails={match} />
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default TeamMatches
