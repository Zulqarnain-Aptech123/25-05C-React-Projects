import { useEffect } from "react"
import { useState } from "react"

const App = () => {

  // localStorage.clear()
  
  const [detail, setDetaitl] = useState('')
  const [task, setTask] = useState([])

  const submitHandle = (event) => {
    event.preventDefault();

    const addTask = [...task];

    addTask.push({ title, detail });
    setTask(addTask)
    setTitle('')
    setDetaitl('')

  }

  const deleteNote = (idx) => {
    const addTask = [...task];

    addTask.splice(idx,1);


    setTask(addTask)
  }
  // const [first, setfirst] = useState(second)
  //save
  const [title, setTitle] = useState(()=>{
    return localStorage.getItem("Note") || ""
  });

  console.log(title);
  
  useEffect(()=>{
    localStorage.setItem("Note",title)
  },[title]);
  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form onSubmit={(event) => {
        submitHandle(event)
      }}
        className="flex gap-4 lg:w-1/2 p-10 flex-col items-start ">
        <h1 className="text-4xl mb-2 font-bold">Add Notes</h1>

        <input type="text" value={title}
          onChange={(e) => {
            setTitle(e.target.value)

          }}
          className="px-5 w-full font-medium py-2 border-2 outline-none rounded"
          placeholder="Enter Note"
        />


        <textarea name="" id="" value={detail}
          onChange={(e) => {
            setDetaitl(e.target.value)

          }}
          className="px-5 w-full font-medium flex items-start flex-row h-32 py-2 border-2 outline-none rounded"

          placeholder="Enter Detailes"
        >

        </textarea>

        <button
          className="bg-white active:scale-95 
          font-medium w-full  outline-none rounded
           text-black px-5 py-2 "
        >Add Note</button>
      </form>
      <div className="lg:w-1/2 lg:border-1-2 p-10 ">
        <h1 className="text-4xl font-bold">Recent Notes</h1>

        <div
          className="flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto">
          {task.map(function (elem, idx) {
            return <div key={idx}
              className="flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-4xl text-black pt-9 pb-4 px-4">


              <div >
                <h3 className="leading-tight text-lg font-bold text-white">{elem.title}</h3>
                <p className="mt-2 leading-tight text-xs font-semibold text-gray-600"> {elem.detail}</p>
              </div>
              <button
                className="w-full 
            cursor-pointer active:scale-95
            bg-red-500 py-1 text-xs rounded 
            font-bold text-white"
                onClick={() => {
                  deleteNote(idx)
                }}
              >Delete </button>
            </div>
          })}
        </div>

      </div>
    </div>
  )
}

export default App