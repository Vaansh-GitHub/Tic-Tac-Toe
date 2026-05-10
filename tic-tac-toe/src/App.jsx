import { useEffect, useState } from "react";
import { addElement ,checkWin} from "./index.js";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill("#"));

  useEffect(() => {
    if(checkWin(board)==='X')
    {
      alert("You win!");
      window.location.reload();
    }
    if(checkWin(board)==='O')
    {
      alert("Computer win!");
      window.location.reload();
    }
    if (board.every((element) => element !== "#")) {
      alert("It's a draw!");
      window.location.reload();
    }
  }, [board]);

  function handleClick(index) {
    if (board[index] !== "#") return;

    const next = board.slice();
    next[index] = "X";
    setBoard(next);

    const pos = addElement(next);
    if (pos >= 0) {
      const withO = next.slice();
      withO[pos] = "O";
      setBoard(withO);
    }
  }

  return (
    <>
      <div className="grid">
        {board.map((element, index) => (
          <div
            className={String(index + 1)}
            key={index}
            onClick={() => handleClick(index)}
          >
            {element === "#" ? "" : element}
          </div>
        ))}
      </div>
    </>
  );
}
