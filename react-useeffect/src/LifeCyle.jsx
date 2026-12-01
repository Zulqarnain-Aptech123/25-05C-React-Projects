// import { useEffect, useState } from 'react'

import { useEffect, useState } from "react"

// const LifeCyle = () => {
//     const [count, setCount] = useState(0);
//     const [data, setData] = useState(0);

//     useEffect(() => {
//         console.log("Component Mounted");
//         setCount(count + 1);
//         setData(data + 1);
//         return () =>{
//             console.log("Component Unmounted");
//         };
//     }, 
//     []);

//     useEffect(() => {
//         if (count > 1 || data > 1) {
//             console.log("Componenet Update");
//         }
//     }, [count, data]);

//     return (
//         <div>
//             Life Cycle
//             <h1>Count: {count}</h1>
//             <h1>Data: {data}</h1>

//             <button
//                 onClick={() => setCount(count + 1)}
//             >Increase Count
//             </button>
//             ||
//             <button
//                 onClick={() => setData(data + 1)}
//             >Increase Count
//             </button>
//         </div>
//     )
// }

// export default LifeCyle










const LifeCyle = () => {

    const [count, setCount] = useState(0)
    useEffect(()=>{
        //Mounting
        console.log("Component Mounted");
//Updating 
console.log("Count Updating ");

// unmounting
return () =>{
    console.log("Componenet Unmounted");
    
}


        
    },[count])
  return (
    <>
    <div>LifeCyle</div>

    <h1>Count : {count}</h1>

    <button onClick={()=>{
        setCount(count +1)
    }}>Increarse</button>
    </>
  )
}

export default LifeCyle












