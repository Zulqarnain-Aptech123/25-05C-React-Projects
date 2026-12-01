
import { useState } from "react"
function Counter()
{
    const [count,setcount] = useState(0)
const Increase = () =>
{
    setcount(count+1) 
}
const decrease = () =>
{
    if(count<=0)
    {
 alert("Value must be greater than zero")
    }
    else
    {
    setcount(count-1)
       
    }
}

return {count,Increase,decrease}
}

export default Counter