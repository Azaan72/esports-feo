import { useEffect, useState } from "react";

function Matches() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    fetch("http://eplatform.test/api/matches")
      .then((res) => res.json())
      .then((data) => setMatches(data));
  }, []);

  return (
    <div>
      <h1>Matches</h1>
      <ul>
        {matches.map((match) => (
          <li key={match.id}>

            <img 
            src={match.home_team.logo_url} 
            alt={match.home_team.name} 
            />
            {match.home_team.name} vs {match.away_team.name}

            <img 
            src={match.away_team.logo_url} 
            alt={match.away_team.name} 
            />
            
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Matches;