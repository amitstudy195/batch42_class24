import { memo } from "react";

interface CountBtnProps{
    handleCount:()=>void 
}

function CountBtn({handleCount}:CountBtnProps) {

    console.log("3 countBtn");
    

  return (
    <>
    <button onClick={handleCount}>
        Increase Count
    </button>
    </>
  )
}

export default memo(CountBtn)