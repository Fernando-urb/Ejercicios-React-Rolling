import TextType from './TextType/TextType';
import SplitText from "./TextType/SplitText";

const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};


export const Hero = () => {
  return (
    <div>
        {/* Hero */}
<div className=" via-transparent">
  <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-8">


    {/* Title */}
    <div className="max-w-3xl text-center mx-auto">
        <SplitText
  text="Bienvenido a mi Pagina de Ejercicios de React"
  className="text-5xl font-semibold text-center text-white"
  delay={100}
  duration={0.6}
  ease="power3.out"
  splitType="chars"
  from={{ opacity: 0, y: 40 }}
  to={{ opacity: 1, y: 0 }}
  threshold={0.1}
  rootMargin="-100px"
  textAlign="center"
  onLetterAnimationComplete={handleAnimationComplete}
/>
      
    
    </div>
    {/* End Title */}

    <div className="max-w-xl text-center mx-auto text-white">
         <p>
             Esta página está diseñada para ser su campo de práctica ideal, ofreciendo una colección curada de ejercicios y desafíos prácticos con React. Desde los conceptos básicos de componentes y props hasta la gestión avanzada del estado con Hooks, aquí encontrarán todo lo necesario para solidificar su aprendizaje y llevar sus habilidades de desarrollo al siguiente nivel. ¡Manos a la obra y a codificar!"
         </p>
   



    </div>

    {/* Buttons */}
    <div className="text-center">
      <a className="inline-flex justify-center items-center gap-x-3 text-center bg-linear-to-tl from-blue-600 to-violet-600 shadow-lg shadow-transparent hover:shadow-blue-700/50 border border-transparent text-white text-sm font-medium rounded-full focus:outline-hidden focus:shadow-blue-700/50 py-3 px-6" href="#">
       Comenzar
        <svg className="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </a>
    </div>
    {/* End Buttons */}
  </div>
</div>
{/* End Hero */}
    </div>
  )
}
