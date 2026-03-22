
interface AgeProps{
    age:number 
}
import { memo } from "react"
function Age({age}:AgeProps) {
    console.log("4 Age");
    
  return (
    <div>Age is {age}</div>
  )
}

export default memo(Age)