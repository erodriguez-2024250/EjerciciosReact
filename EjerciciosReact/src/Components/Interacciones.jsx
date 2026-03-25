
import { useState } from "react"

export const Interacciones = () => {

    const [contador, newContador] = useState(0);

  return (
    <div>
      <h1>Contador</h1>

      <p>Contador: {contador}</p>
      
      <button onClick={() => newContador(contador + 1)}>
        Incrementar
      </button>

      <button onClick={() => newContador(0)}>
        Reiniciar
      </button>

    </div>
  )
}
