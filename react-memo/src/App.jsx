// import { useState } from "react";
// // import Child from "./Child";

import { useMemo, useState } from "react"

// const App = () => {
//   console.log("App component called!");
//   // const [count, setCount] = useState(0);

//   return (
//     <div>
//       {/* <h1>React Memo</h1>
//       <h3>Count: {count}</h3>
//       <button onClick={() => setCount(count + 1)}>Click Me</button> */}
//       {/* <Child /> */}
//     </div>
//   )
// }

// export default App






const App = () => {

  const [count, setCount] = useState(0);
  const [name, setName] = useState('')
  const result = useMemo(()=>{
    return expensiveCalculation(5)
  },[])
  function expensiveCalculation(num) {
 
    console.log("Calculating...");

    let result = 0

    for (let i = 0; i < 10000000000; i++) {
      // Simulating an expensive calculation
      result += num // result = result + num
    }
    return result
  }


  return (
    <div>
      <h1>React Memo</h1>
      <h3>Count: {count}</h3>
      <button onClick={() => 
        setCount(count + 1)}>Click Me</button>
      <br />
      <br />
      <input type="text" value={name} 
      onChange={(e) => setName(e.target.value)} />

      <h3>Hello, {name}</h3>
      <h3>Result : {result}</h3>
    </div>
  )
}

export default App
