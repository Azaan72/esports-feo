import { Routes, Route, Link } from "react-router-dom";
import Games from "./pages/Games";
import Matches from "./pages/Matches";
import Teams from "./pages/Teams";

function App() {
  return (
    <div>
      <nav>
          <Link to="/games">Games</Link> |{" "}
          <Link to="/matches">Matches</Link> |{" "}
          <Link to="/teams">Teams</Link>
      </nav>

      <Routes>
            <Route path="/" element={<Games />} />
            <Route path="/games" element={<Games />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/teams" element={<Teams />} />
      </Routes>
    </div>
  );
}

export default App;