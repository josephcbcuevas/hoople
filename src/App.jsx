import { useState, useEffect } from "react";
import Board from "./components/Board";
import players from './players.json'

export default function App() {
  return (
    <main>
      <h1>Hoople</h1>
      <p>
        Try to guess the mystery NBA player in 5 tries. After each guess, Hoople
        compares your player to the mystery player by team, conference,
        position, jersey number and years in the league. Green means an exact
        match, yellow means you're close, and arrows show whether the number or
        years are higher or lower.
      </p>
      <Board />
    </main>
  );
}
