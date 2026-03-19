import { useEffect, useState } from "react";

function Games() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    fetch("http://eplatform.test/api/games")
      .then((res) => res.json())
      .then((data) => setGames(data));
  }, []);

  return (
    <div>
      <h1>Games</h1>
      <ul>
        {games.map((game) => (
          <li key={game.id}>{game.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Games;