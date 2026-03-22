

// import { useCallback, useState, useSyncExternalStore } from "react"
// import Age from "./components/Age"
// import AgeBtn from "./components/AgeBtn"
// import Count from "./components/Count"
// import CountBtn from "./components/CountBtn"
// import Title from "./components/Title"

import { useMemo, useState } from "react"


// function App() {

//   //create the state variable for the count and age
//   const [count, setCount] = useState(0);
//   const [age, setAge]=useState(18)

//   //function to increase the count
//   const handleCount=useCallback(()=>{
//     setCount(count+1)
//   },[count])
//   //function to increase the age
//   const handleAge=useCallback(()=>{
//     setAge(age +1)
//   },[age])
//   return (
//     <div>
//       <Title />
//       <Count count={count} />
//       <CountBtn handleCount ={handleCount} />
//       <Age age={age}/>
//       <AgeBtn handleAge={handleAge} />
//     </div>
//   )
// }

// export default App

function App() {
  const [count, setCount] = useState<number>(0)

  const sumofNumber=useMemo(()=>{
    console.log("sum of the number calculation");
    let total=0;
    for(let i=0; i<1000000;i++){
      total=total+i 
    }
    return total
    
  },[])
  return (
    <div>
      <h2>Count is: {count}</h2>
      <button onClick={()=>setCount(count+1)}>Increase the count</button>

      <h3>Sum of numbers:{sumofNumber}</h3>
    </div>
  )
}

export default App