import axios from 'axios'
import { useState } from 'react'

const App = () => {

  const [data, setData] = useState([])

  const getData = async () => {
    const response = await axios.get('https://picsum.photos/v2/list')

// console.log(response.data);

    setData(response.data)
   

  }

  return (
    <>
      <div>API Calling
      </div>


      <button onClick={getData}>Get Data</button>
      <div>
        {data.map(function(elem,idx){
          return <h4>Hello,{elem.author} {idx} </h4>
        })}
      </div>
    </>
  )
}

export default App