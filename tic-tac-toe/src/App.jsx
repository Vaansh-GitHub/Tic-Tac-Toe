import { useEffect } from "react";
import { addElement } from "./index.js";

const board=['#','#','#','#','#','#','#','#','#'];
export default function App() {
  useEffect(()=>{
    
  },[board]);
  return (
    <>
      <InitializeBoard/>
    </>
  )
}

function InitializeBoard()
{
  return (
    <div className="grid">
      {
        board.map((element,index)=>{
          return <div className={index+1} key={index} onClick={(e)=>{
            if(e.target.innerHTML !== '')
            {
              return;
            }
            board[(Number)(e.target.className)-1]='X';
            addElement(e.target,'X',board)}
          }>{element==='#'?'':element}</div>
        })
      }
    </div>
  );
}

