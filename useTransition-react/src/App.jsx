import { useTransition } from "react"


const App = () => {

  const [pending, startTransition] = useTransition()

  const handleClick = () => {
    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
    });
  };
  return (
    <div>
      <h2>Use Transition Example</h2>
      {
        pending && <p>Loading...</p>
      }
      <button disabled={pending} onClick={handleClick} >Load Data</button>
    </div>
  )
}

export default App
