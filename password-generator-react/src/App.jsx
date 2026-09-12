import { useState } from 'react'
import './App.css'
import Visor from './Components/Visor'
import Formulario from './Components/Formulario'

function App() {

  const [longitud, setLongitud] = useState(10);
  const [minusculas, setMinusculas] = useState(true);
  const [mayusculas, setMayusculas] = useState(true);
  const [numeros, setNumeros] = useState(true);
  const [simbolos, setSimbolos] = useState(true);
  const [password, setPassword]= useState("");

function generarPassword() {
  let permitidos= ""

  if (minusculas) {
    permitidos += "abcdefghijklmnopqrstuvwxyz"
  }; 

  if (mayusculas) {
    permitidos += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  };

  if (numeros) {
    permitidos += "0123456789"
  };

  if (simbolos) {
    permitidos += "!@#$%^&*"
  };

  let long = parseInt(longitud);

  let resultado=""

  for (let i=0; i< long; i++) {
    resultado+= permitidos[Math.floor(Math.random() * permitidos.length)]
  }

  if (permitidos=== "") {
    return
  } else {
      setPassword(resultado);
  }

  
}


  return (
    <main className='bg-[#0c0e13] text-white min-h-screen w-full flex flex-col  items-center justify-center'>
      <h1 className='text-3xl tracking-wider uppercase p-3 font-bold mb-2 text-[#63d2be]'>
        Generador de contraseñas
      </h1>
      <section className=' bg-[#13161e] relative w-full max-w-lg flex flex-col gap-4 rounded-xl p-4'>
        <Visor password={password}/>
        <Formulario 
          longitud={longitud} setLongitud= {setLongitud} 
          minusculas={minusculas} setMinusculas={setMinusculas}
          mayusculas={mayusculas} setMayusculas={setMayusculas}
          numeros={numeros} setNumeros={setNumeros}
          simbolos={simbolos} setSimbolos={setSimbolos}
          generarPassword={generarPassword}
          />
      </section>
    </main>
  )
}

export default App
