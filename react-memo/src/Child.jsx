import {React, useState } from "react";

const Child =  React.memo(() => {
    console.log("Child Component Renders");
    
    const [data, setData] = useState(0)
  return (
    <div>
        <h2>Child Component</h2>
        <p>Data: {data}</p>
        <button onClick={() => setData(data + 1)}>Update Data</button>
    </div>
  )
})

export default Child
