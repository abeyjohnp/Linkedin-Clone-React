import { useState } from "react"
import Navbar from "./components/Navbar"
let count = 0


export function App() {
  
  let [count, setCount] = useState(0) //any fn that starts with use is a hook

  function handleClickadd()
  {
    setCount(count+1)
  }
  function handleClicksubt()
  {
    setCount(count-1)
  }
  return (
    <div> 
      <Navbar />
      {count}
      <button onClick = {handleClickadd}>Increase Count</button>
      <button onClick = {handleClicksubt}>Decrease Count</button>
    </div>
  );
}

export default App;
