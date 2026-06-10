// import React, { useState } from 'react'
// import Elstar from './elstar project/elstar'
import { useState } from 'react'; 

const App = () => {
  const [count, setCount] = useState(0);
  return (
<div>
  <h1>{count}</h1>

  <button
    onClick={() => {
      if (count < 10) {
        setCount(count + 1);
      }
    }}
  >
    Increase
  </button>

  <button
    onClick={() => {
      if (count > 0){
         setCount(count - 1);
      } else {
        setCount("invalid count")
      }  
    }}
  >
    Decrease
  </button>

  <button
    onClick={() => {
      setCount(0);
    }}
  >
    Reset
  </button>
</div>
  )
};
export default App;