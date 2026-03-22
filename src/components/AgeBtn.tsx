import { memo } from "react";

interface AgeBtnProps{
    handleAge:()=>void 
}


function AgeBtn({handleAge}:AgeBtnProps) {
    console.log("5 Age Btn");
    
  return (
    <>
    <button onClick={handleAge}>Increase Age</button>
    </>
  )
}

export default memo(AgeBtn)