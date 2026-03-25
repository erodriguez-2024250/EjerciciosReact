import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './Styles/index.css'
import { Perfil } from './Components/Perfil.jsx'
import { CursosDisponibles } from './Components/CursosDisponibles.jsx'
import { Interacciones } from './Components/Interacciones.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <Perfil nombre="André Rodríguez" curso="6to Perito" edad="17" carne="2024250"/>

    <CursosDisponibles curso="Programación" docente="Lic. Piter Negro" 
    horario="Lunes a viernes de 10am a 3pm"/>

    <CursosDisponibles curso="Pintura" docente="Lic. Marlon" 
    horario="Lunes a jueves de 8am a 12pm"/>

    <CursosDisponibles curso="Matemática" docente="Lic. Black Paiz" 
    horario="Lunes a viernes de 12pm a 5pm"/>

    <Interacciones />

  </StrictMode>,

)
