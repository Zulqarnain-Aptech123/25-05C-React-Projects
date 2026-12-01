
const App = () => {
    // localStorage.setItem("username","Zulqarnain")
    // localStorage.setItem("age",27.9)

    // const username = localStorage.getItem("username");

    // console.log(username);
    // const age = localStorage.getItem("age");

    // console.log(age);

    // localStorage.removeItem('age')

    // localStorage.clear()
    const user = {
      name:"Aptech",
      age: 67,
      email: "aptech-education@gmail.com"
    };

    //save - convert json
    localStorage.setItem("user",JSON.stringify(user));

    const getdata = JSON.parse(localStorage.getItem("user"))

    console.log(typeof(getdata));
    console.log(getdata);
    

    
    
  return (
    <div>App</div>
  )
}

export default App