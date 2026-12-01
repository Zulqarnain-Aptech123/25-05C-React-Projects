import Counter from "./counter"


const App = () => {
 const {count,Increase,decrease} = Counter()
  return (
    <>
        <h1>Counter : {count}</h1>

        <button onClick={Increase}  >Increase</button>
        <button onClick={decrease}  >Decrease</button>

    </>
  )
}

export default App