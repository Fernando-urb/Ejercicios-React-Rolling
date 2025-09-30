import { Header } from "./Components/Header/Header";
import { Hero } from "./Components/MainC/Hero.jsx";
import { EjercicioOne } from "./Components/Ejercicios/EjercicioOne.jsx";
import { Cards } from "./Components/Cards/Cards.jsx";

import "preline/preline.js";
import { EjercicioThree } from "./Components/Ejercicios/EjercicioThree.jsx";
import { EjercicioFour } from "./Components/Ejercicios/EjercicioFour.jsx";

function App() {
  return (
    <div className="min-h-screen w-full relative flex flex-col bg-white dark:bg-black">
      <Header />
      <main className="min-h-screen ransition-all duration-300  lg:inset-0 pt-13 px-3 pb-3  flex flex-col gap-5 items-center bg-linear-to-b from-violet-600/10">
        <Hero />
        {/* ejercicio -1 */}
        <EjercicioOne />
        {/* ejercicio-2 */}
        <Cards
          componente={"My friend"}
          titulo={"Hello world (parte 2)"}
          descripcion={
            "Modificar el componente anterior y enviar mediante props el valor “My friend” de manera que el mensaje quede de la siguiente forma:"
          }
          github=""
        />
        {/* ejercicio-3 */}
        <EjercicioThree
          componente={"My friend"}
          titulo={"Hello world (parte 3)"}
          descripcion={
            "Modificar el programa anterior agregando al componente un state con la clave msj: “(from changed state)”, además agregar un botón al presionar este botón (onClick), el state de la clave msj se debe mostrar por pantalla de la siguiente manera:"
          }
          github=""
        />
        {/* ejercicio-4  */}
         <EjercicioFour />
      </main>

      {/* <Footer /> */}
    </div>
  );
}

export default App;
