import {  useFormStatus } from 'react-dom';

const SubmitBtn = () => {
   const {pending} = useFormStatus();
   console.log(pending);
   
  return (
    <div>
        <input type="text" name="name" id="name" placeholder="Name" required />
        <br />
        <br />

        <input type="email" name="email" id="email" placeholder="Email" required />
        <br />
        <br />
        <input type="password" name="password" id="password" placeholder="Password" required />
        <br />
        <br />
        <button type="submit" disabled= {pending}>{pending ? "Submitting..." : "submit"}</button>
    </div>
  )
}

export default SubmitBtn
