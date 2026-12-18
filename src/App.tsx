import { useState, useEffect } from "react";
import Board from "./components/Board";
import players from './players.json'
import type {JSX} from 'react'

export default function App():JSX.Element {
  return (
    <main>
      <h1>HOOPLE</h1>
      <p>
        Try to guess the mystery NBA player. After each guess, Hoople
        compares your player to the mystery player by team, conference, division,
        position, jersey number and years in the league. Green means an exact
        match, yellow means you're close, and arrows show whether the number or
        years are higher or lower.
      </p>
      <Board />
    </main>
  );
}
