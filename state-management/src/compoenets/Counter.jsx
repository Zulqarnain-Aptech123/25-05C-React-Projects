import { useState } from "react"

const Counter = () => {
    const [count, setCount] = useState(0)
function Increament(){
    setCount(count+1)
    console.log(count);
}
function Decreament(){
    setCount(count-1)
    console.log(count); 
}
function reset(){
    setCount(0)
    console.log(count);  
}
    return (
        <div>
            <h2>Counter: {count}</h2>
            <button onClick={Increament}>Increament</button>
            <button onClick={Decreament}>Decreament</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}
export default Counter
