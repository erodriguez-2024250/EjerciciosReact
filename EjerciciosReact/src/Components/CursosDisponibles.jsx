
export const CursosDisponibles = ({curso,docente,horario}) => {
  return (
    
    <card>

        <h1><strong>Curso: </strong> {curso} </h1>
        
        <p><strong>Docente: </strong> {docente} </p>
        <p><strong>Horario: </strong> {horario} </p>

    </card>
  )
}
