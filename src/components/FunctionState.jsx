import { useState } from 'react'

// raccourci rfce 

function FunctionState() {
    const [counter, setCounter] = useState(0)

    console.log(counter)
  return (
    <div>
      <p>Function State : {counter}</p>
      {/* L'arrow function évite que la fonction ne se déclenche automatiquement et bloque le site */}
      <button onClick={() => setCounter(prevCounter => prevCounter + 1)}>State dans Function</button>
    </div>
  )
}

export default FunctionState
