import { memo } from "react";

const Child = memo(({ onClick }) => {
    console.log('Child Component Renders');
    
  return (
    <div>
      <h2>Child Component</h2>

      <button onClick={onClick}>Click Here</button>
    </div>
  )
})

export default Child
