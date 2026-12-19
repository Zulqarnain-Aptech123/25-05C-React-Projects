import { useCallback, useState } from "react";
import Child from "./Child";


const App = () => {
  const [count, setCount] = useState(0)
  console.log('App component Renders');

  const handleClick = useCallback(() => {
    console.log('Button Click from Child Comp');
  }, [])
  return (
    <div>
      <h1>Use Callback </h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <p>Count: {count}</p>

      <Child onClick={handleClick} />
    </div>
  )
}

export default App