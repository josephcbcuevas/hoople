import Board from "./components/Board";
import type { JSX } from "react";

export default function App(): JSX.Element {

  const headerStyle = {
    "display":"flex",
    "justify-content":"center",
    "align-items":"center",
    "gap":"10px"
  }
  return (
    <main>
      <div style={headerStyle}><img src="../src/assets/hoople-icon.svg" className="icon"/><h1>HOOPLE</h1></div>
      <p>
        Try to guess the mystery NBA player. After each guess, Hoople compares
        your player to the mystery player by team, conference, division,
        position, jersey number and years in the league. Green means an exact
        match, yellow means you're close, and arrows show whether the number or
        years are higher or lower.
      </p>
      <Board />
    </main>
  );
}
