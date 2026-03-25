
export const Perfil = ({nombre, curso, edad, carne}) => {
  return (
    <div>
        <h1>Perfil</h1>

        <p><strong>Nombre:</strong> {nombre}</p>
        <p><strong>Curso:</strong> {curso}</p>
        <p><strong>Edad:</strong> {edad}</p>
        <p><strong>Carne:</strong> {carne}</p>
    </div>
  )
}
