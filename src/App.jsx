import { useState } from 'react'

const App =() => {
  const [counter, setCounter] = useState(0)

  const incremento =() =>{
    setCounter(counter + 1)
  }

  const resetear = () => setCounter(0)

  const decremento =() =>{
    setCounter(counter - 1)
  }

  console.log('renderizando', counter);
  

  return(
    <div>
      <div>{counter}</div>
      <button onClick={incremento}>
        incrementar
      </button>
      <button onClick={decremento}>
        decrementar
      </button>
      <button onClick={resetear}>
        resetear
      </button>
    </div>
    
  )
}

export default App