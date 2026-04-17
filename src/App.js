// a component is piece of reusable code that represent
//  a part of a user interface.
// are used to render,manage and update the UI elements
//<button> is a JSX element
//<> and </> to wrap multiple adjacent JSX elements 
//making an interactive component
//TO remember things component use state.

// import React from "react";
// Completing the game
//Lifting state up
//Lifting state into a parent component is common when React
// components are refactored.
//Array(9).fill(null) creates an array with nine elements and 
// sets each of them to null.
// Lifting sate up,again

import { useState } from "react";
function Square({value,onSquareClick}){
  return(
  <button
  className="square"
    onClick={ onSquareClick }>
    {value}
    </button>
  );
}
function Board({xIsNext,squares,onPlay}){
  // const[xIsNext,setXIsNext]=useState(true);
  // const[squares,setSquares]=useState(Array(9).fill(null));

  function handleClick(i){
    if(calculateWinner(squares) || squares[i]){
      return;
}
    // function handleClick(i){
  //   if(squares[i] || calculateWinner(squares)){
  //     return;
  //   }
    const nextSquares=squares.slice();
    nextSquares[i]=xIsNext ? "X" : "0";
    onPlay(nextSquares);
}

  //   if(xIsNext){
  //     nextSquares[i]="X";
  //   } else{
  //     nextSquares[i]="O";
  //   }
  //   onPlay(nextSquares);
  // }
  //   setSquares(nextSquares);
  //   setXIsNext(!xIsNext);
  // }

  const winner=calculateWinner(squares);
  let status;
  if(winner){
    status="Winner: " + winner;
    } else{
      status="Next player: " + (xIsNext ? "X" : "O");
        }
  return(
    <>
    <div className="status">{status}</div>
    <div className="board-row">
        <Square value={squares[0]} onSquareClick={()=>handleClick(0)}/>
        <Square value={squares[1]} onSquareClick={()=>handleClick(1)}/>
        <Square value={squares[2]} onSquareClick={()=>handleClick(2)}/>
    </div>

    <div className="board-row">
      <Square value={squares[3]} onSquareClick={()=>handleClick(3)}/>
     <Square value={squares[4]} onSquareClick={()=>handleClick(4)}/>
      <Square value={squares[5]} onSquareClick={()=>handleClick(5)}/>
    </div>

    <div className="board-row">
     <Square value={squares[6]} onSquareClick={()=>handleClick(6)}/>
     <Square value={squares[7]} onSquareClick={()=>handleClick(7)}/>
     <Square value={squares[8]} onSquareClick={()=>handleClick(8)}/>
    </div>
    </>
  );
}
function Game(){
  // const[xIsNext,setXIsNext]=useState(true);
  const[history,setHistory]=useState([Array(9).fill(null)]);
  const[currentMove,setCurrentMove]=useState(0);
  const xIsNext=currentMove % 2 ===0;
  const currentSquares=history[currentMove];

  function handlePlay(nextSquares){
    const nextHistory=[...history.slice(0,currentMove+1),nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length-1);
    // setXIsNext(!xIsNext);
  }

  function jumpTo(nextMove){
    setCurrentMove(nextMove);
    // setXIsNext(nextMove % 2 ===0);
  }

  //Here,[...history,nextSquares] creates a new array that
  // contains all the items in history,followed by nextSquares.

  // function handlePlay(nextSquares){
  //   setHistory([...history,nextSquares]);
  //   setXIsNext(!xIsNext);
  //   //TODO
  // }
  // function jumpTo(nextMove){
  //   // TODO
  // }
  const moves=history.map((squares,move)=>{
    let description=move>0? "Go to move #" +move: "Go to game start";
    // {
    //   description='Go to move #' +move;
    // } else{
    //   description='Go to game start';
    // }
    return(
      <li key={move}>
        <button onClick={()=>jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return(
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay}/>
        {/* <Board/> */}
      </div>
      <div className="game-info">
        <ol>{/*TODO*/}</ol>
      </div>
    </div>
  );
}
function calculateWinner(squares){
  const lines=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];
  for(let i=0; i<lines.length;i++){
    const[a,b,c]=lines[i];
    if(squares[a]&&squares[a]===squares[b]&&squares[a]===squares[c]){
      return squares[a];
    }
  }
  return null;
}
export default Game;

// Why immutability is important
//an ability to undo and redo certain actions is a common requirement for apps.
// Taking turns
// Declaring a winner
//   const [value, setValue] = useState(null);
//Storing a history of moves
//Showing the past moves


//   function hadleClick(){
//     setValue('X');

//   }
//   return(
//   <button 
//     className="square"
//     onClick={hadleClick}
//   >
//     {value}
//     </button>
//   );
// }


//     <div className="board-row">
//     <button className="square">1</button>
//     <button className="square">2</button>
//     <button className="square">3</button>
//     </div>
//     <div className="=board-row">
//       <button className="square">4</button>
//     <button className="square">5</button>
//     <button className="square">6</button>
//     </div>
//     <div className="board-row">
//     <button className="square">7</button>
//     <button className="square">8</button>
//     <button className="square">9</button>
//     </div>
//   );
// }

// function Square({value}) indicates the Square component
//can be passed a prop called value.

