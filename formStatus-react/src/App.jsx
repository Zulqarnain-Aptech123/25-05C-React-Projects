import SubmitBtn from "./SubmitBtn"

const App = () => {
  const formSubmit = async () => {
    await new Promise((resolve) 
    => setTimeout(resolve, 2000))
    console.log('Form submitted')
  }
  return (
    <div>
      <h1>Form Status in React</h1>

      <form action={formSubmit} >
      <SubmitBtn/>
      </form>
    </div>
  )
}

export default App
