import { useEffect, useState } from 'react'
import axios from 'axios'
import Gallery from './components/Gallery'

const App = () => {
  const [data, setData] = useState([])
  const [index, setIndex] = useState(1)
  async function getData() {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);
    setData(response.data)
    // console.log(response.data);
  }

  useEffect(() => {
    getData()
  }, [index])
  let printData = <h3 
  className='text-gray-400 text-sm 
  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>;
  if (data.length > 0) {
    printData = data.map(function (elem, idx) {
      return <div key={idx} >
        <Gallery elem= {elem} />
      </div >
    })
  }
  return (
    <div className="bg-black h-screen overflow-auto p-4 text-white">
      <div className='flex h-[82%] flex-wrap gap-4 p-2 '>
        {printData}
      </div>

      <div className='flex justify-center gap-4 mt-4 items-center p-4'>

        <button
          className='bg-orange-500 text-sm rounded px-2 py-2 font-semibold active:scale-95 cursor-pointer '
          onClick={() => {
            if (index > 1) {
              setIndex(index-1)
              setData([])
            }

          }}
        >Prev
        </button>
        <h4>Page {index}</h4>
        <button
          className='bg-orange-500 text-sm rounded px-2 py-2 font-semibold active:scale-95 cursor-pointer '
          onClick={() => {
           setIndex(index+1)
           setData([])
          }}
        >Next
        </button>
      </div>
    </div>


  )
}

export default App