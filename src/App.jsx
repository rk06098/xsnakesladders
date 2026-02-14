import React, { useState } from 'react';

const SnakesAndLadders = () => {
  // Game Configuration
  const target = 100;
  const snakes = { 99: 78, 95: 75, 93: 73, 87: 24, 62: 19, 64: 60, 54: 34, 17: 7 };
  const ladders = { 4: 14, 9: 31, 20: 38, 28: 84, 40: 59, 63: 81, 71: 91 };

  // State
  const [p1Pos, setP1Pos] = useState(1);
  const [p2Pos, setP2Pos] = useState(1);
  const [turn, setTurn] = useState(1); // 1 for P1, 2 for P2
  const [lastRoll, setLastRoll] = useState(null);
  const [winner, setWinner] = useState(null);

  // Generate board numbers in Boustrophedon (zigzag) order
  const getBoardCells = () => {
    let cells = [];
    for (let row = 10; row >= 1; row--) {
      let rowCells = [];
      for (let col = 1; col <= 10; col++) {
        rowCells.push((row - 1) * 10 + col);
      }
      if (row % 2 === 0) rowCells.reverse();
      cells.push(...rowCells);
    }
    return cells;
  };

  const rollDice = () => {
    if (winner) return;

    const roll = Math.floor(Math.random() * 6) + 1;
    setLastRoll(roll);

    let currentPos = turn === 1 ? p1Pos : p2Pos;
    let nextPos = currentPos + roll;

    // Exact 100 rule
    if (nextPos <= target) {
      // Check for Snakes or Ladders
      if (snakes[nextPos]) nextPos = snakes[nextPos];
      else if (ladders[nextPos]) nextPos = ladders[nextPos];

      if (turn === 1) setP1Pos(nextPos);
      else setP2Pos(nextPos);

      if (nextPos === target) {
        setWinner(turn);
        return;
      }
    }

    setTurn(turn === 1 ? 2 : 1);
  };

  const resetGame = () => {
    setP1Pos(1);
    setP2Pos(1);
    setTurn(1);
    setWinner(null);
    setLastRoll(null);
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={{ margin: '0 0 10px 0' }}>Snake & Ladders</h1>

        {/* Info Header */}
        <div style={headerStyle}>
          <div>
            {winner ? (
              <span style={{ color: 'green', fontWeight: 'bold' }}>
                🏆 Player {winner} wins! <span style={{ color: 'red', fontWeight: 'normal' }}>🥈 Player {winner === 1 ? 2 : 1} loses</span>
              </span>
            ) : (
              <span>Turn: <span style={{ ...tokenStyle, backgroundColor: turn === 1 ? 'red' : '#007bff' }}>P{turn}</span></span>
            )}
          </div>
          <div style={{ fontSize: '12px' }}>
            <span style={{ color: 'red' }}>● P1</span> <span style={{ color: '#007bff', marginLeft: '10px' }}>● P2</span>
          </div>
        </div>

        {/* The Board */}
        <div style={boardStyle}>
          {getBoardCells().map((num) => (
            <div key={num} style={cellStyle}>
              <span style={numStyle}>{num}</span>
              
              {/* Snake/Ladder Indicators */}
              {snakes[num] && <span style={snakeLabel}>{`S→${snakes[num]}`}</span>}
              {ladders[num] && <span style={ladderLabel}>{`L→${ladders[num]}`}</span>}

              {/* Player Tokens */}
              <div style={tokenContainer}>
                {p1Pos === num && <div style={{ ...tokenStyle, backgroundColor: 'red' }}>P1</div>}
                {p2Pos === num && <div style={{ ...tokenStyle, backgroundColor: '#007bff' }}>P2</div>}
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div style={{ marginTop: '20px' }}>
          <button onClick={rollDice} disabled={!!winner} style={primaryBtn}>
            🎲 Roll Dice {lastRoll && `(${lastRoll})`}
          </button>
          <button onClick={resetGame} style={secondaryBtn}>Reset</button>
        </div>
        
        <p style={footerText}>Exact 100 is required to win. Land on a <b>ladder</b> to climb up, a <b>snake</b> to slide down.</p>
      </div>
    </div>
  );
};

// --- Styles ---
const containerStyle = { backgroundColor: '#f0f4f8', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' };
const cardStyle = { backgroundColor: '#fff', padding: '25px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', textAlign: 'center', width: '650px' };
const headerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' };
const boardStyle = { display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', border: '1px solid #eee' };
const cellStyle = { width: '60px', height: '60px', border: '1px solid #f0f0f0', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' };
const numStyle = { position: 'absolute', top: '2px', left: '4px', fontSize: '10px', color: '#888' };
const tokenContainer = { display: 'flex', gap: '2px', marginTop: '10px' };
const tokenStyle = { width: '22px', height: '22px', borderRadius: '50%', color: '#fff', fontSize: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const snakeLabel = { fontSize: '9px', color: '#d67373', border: '1px solid #d67373', borderRadius: '8px', padding: '1px 4px', position: 'absolute', top: '2px', right: '2px' };
const ladderLabel = { fontSize: '9px', color: '#4caf50', border: '1px solid #4caf50', borderRadius: '8px', padding: '1px 4px', position: 'absolute', top: '2px', right: '2px' };
const primaryBtn = { padding: '10px 20px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginRight: '10px' };
const secondaryBtn = { padding: '10px 20px', backgroundColor: '#fff', color: '#333', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer' };
const footerText = { fontSize: '12px', color: '#666', marginTop: '20px' };

export default SnakesAndLadders;