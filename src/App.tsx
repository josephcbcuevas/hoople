import Board from "./components/Board";
import Footer from "./components/Footer";
import type { JSX } from "react";
import hoopleIcon from "./assets/hoople-icon.svg";

export default function App(): JSX.Element {
  const headerStyle = {
    display: "flex",
    "justify-content": "center",
    "align-items": "center",
    gap: "10px",
  };

  return (
    <>
      <main>
        <div style={headerStyle}>
          <img src={hoopleIcon} className="icon" alt="Hoople icon" />
          <h1>HOOPLE</h1>
        </div>
        <p className="intro">
          Try to guess the mystery NBA player. After each guess, Hoople compares
          your player to the mystery player by team, conference, division,
          position, jersey number and years in the league. Green means an exact
          match, yellow means you're close, and arrows show whether the number
          or years are higher or lower.
        </p>
        <Board />
      </main>
      <Footer />
    </>
  );
}
