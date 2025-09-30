import ReactLogo from "../../assets/react.svg"

export const Header = () => {
  return (
   
      <header className="sticky top-4 inset-x-0 flex flex-wrap md:justify-start md:flex-nowrap z-50 w-full before:absolute before:inset-0 before:max-w-5xl before:mx-2 lg:before:mx-auto before:rounded-[26px] before:bg-neutral-800/30 before:backdrop-blur-md ">
        <nav className="relative max-w-5xl w-full flex flex-wrap md:flex-nowrap basis-full items-center justify-between py-2 ps-5 pe-2 md:py-0 mx-2 lg:mx-auto">
          <div className="flex items-center">
            
            {/* Logo */}
            <a
              className="flex-none rounded-md text-xl inline-block font-semibold focus:outline-hidden focus:opacity-80"
              href="../templates/agency/index.html"
              aria-label="Preline"
            >
              <div className="flex gap-2">
                <img src={ReactLogo} alt="" />
            <img src="https://universe.rollingcodeschool.com/assets/logoFooter-98ecadab.webp" alt="" width={150} height={50}/>

              </div>
              
            </a>
            {/* End Logo */}
            <div className="ms-1 sm:ms-2"></div>
          </div>
          {/* Boton modo Dark/light */}
          <div className="md:order-3 flex items-center gap-x-3">
            <div className="md:ps-3">
              <button
                type="button"
                className="hs-dark-mode-active:hidden block hs-dark-mode font-medium text-gray-800 rounded-full hover:bg-gray-200 focus:outline-hidden focus:bg-gray-200 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800"
                data-hs-theme-click-value="dark"
              >
                <span className="group inline-flex shrink-0 justify-center items-center size-9">
                  <svg
                    className="shrink-0 size-4"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                  </svg>
                </span>
              </button>
              <button
                type="button"
                className="hs-dark-mode-active:block hidden hs-dark-mode font-medium text-gray-800 rounded-full hover:bg-gray-200 focus:outline-hidden focus:bg-gray-200 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800"
                data-hs-theme-click-value="light"
              >
                <span className="group inline-flex shrink-0 justify-center items-center size-9">
                  <svg
                    className="shrink-0 size-4"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="4"></circle>
                    <path d="M12 2v2"></path>
                    <path d="M12 20v2"></path>
                    <path d="m4.93 4.93 1.41 1.41"></path>
                    <path d="m17.66 17.66 1.41 1.41"></path>
                    <path d="M2 12h2"></path>
                    <path d="M20 12h2"></path>
                    <path d="m6.34 17.66-1.41 1.41"></path>
                    <path d="m19.07 4.93-1.41 1.41"></path>
                  </svg>
                </span>
              </button>
            </div>

            <div className="md:hidden">
              <button
                type="button"
                className="hs-collapse-toggle size-9 flex justify-center items-center text-sm font-semibold rounded-full bg-neutral-800 text-white disabled:opacity-50 disabled:pointer-events-none"
                id="hs-navbar-floating-dark-collapse"
                aria-expanded="false"
                aria-controls="hs-navbar-floating-dark"
                aria-label="Toggle navigation"
                data-hs-collapse="#hs-navbar-floating-dark"
              >
                <svg
                  className="hs-collapse-open:hidden shrink-0 size-4"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="3" x2="21" y1="6" y2="6" />
                  <line x1="3" x2="21" y1="12" y2="12" />
                  <line x1="3" x2="21" y1="18" y2="18" />
                </svg>
                <svg
                  className="hs-collapse-open:block hidden shrink-0 size-4"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          </div>
          {/* Boton modo Dark/light */}

          {/* menu toogle */}
          <div
            id="hs-navbar-floating-dark"
            className="hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow md:block"
            aria-labelledby="hs-navbar-floating-dark-collapse"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-end gap-y-3 py-2 md:py-0 md:ps-7">
              {/* Linkedin  */}
              <a
                className="pe-3 ps-px sm:px-3 md:py-4 text-sm text-white hover:text-neutral-300 focus:outline-hidden focus:text-neutral-300"
                href="../templates/agency/index.html"
                aria-current="page"
              >
                Linkedin
              </a>
              {/* Github  */}
              <a
                className="pe-3 ps-px sm:px-3 md:py-4 text-sm text-white hover:text-neutral-300 focus:outline-hidden focus:text-neutral-300"
                href="#"
              >
                GitHub
              </a>
              {/* Componentes  */}
              <a
                className="pe-3 ps-px sm:px-3 md:py-4 text-sm text-white hover:text-neutral-300 focus:outline-hidden focus:text-neutral-300"
                href="#"
              >
                Componentes
              </a>
             

              {/* Dropdown Link */}
              <div className="hs-dropdown [--strategy:static] md:[--strategy:absolute] [--adaptive:none] md:[--trigger:hover] [--auto-close:inside] md:inline-block">
                {/* Link Button */}
                <button
                  id="hs-pro-anpd"
                  type="button"
                  className="hs-dropdown-toggle md:px-3 md:py-4 w-full md:w-auto flex items-center text-sm text-white hover:text-neutral-300 focus:outline-hidden focus:text-neutral-300"
                  aria-haspopup="menu"
                  aria-expanded="false"
                  aria-label="Dropdown"
                >
                  Ejercicios
                  <svg
                    className="hs-dropdown-open:-rotate-180 md:hs-dropdown-open:rotate-0 duration-300 ms-auto md:ms-1 shrink-0 size-3.5"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {/* End Link Button */}

                {/* Dropdown Menu */}
                <div
                  className="hs-dropdown-menu transition-[opacity,margin] duration-[0.1ms] lg:duration-[150ms] hs-dropdown-open:opacity-100 opacity-0 relative w-full md:w-150 hidden z-10 top-full end-0 rounded-2xl bg-neutral-800 p-1 before:absolute before:-top-4 before:start-0 before:w-full before:h-5 md:after:hidden mt-2 md:mt-0"
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="hs-pro-anpd"
                >
                  <div className="flex flex-col ">
                    {/* Grid */}
                    <div className=" gap-1">
                      <div className="p-5 flex flex-col justify-between bg-neutral-900 rounded-t-xl md:rounded-tr-none md:rounded-tl-xl">
                        {/* Heading */}
                        <div className="mb-5">
                          <a
                            className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                            href="#"
                          >
                          Parte 1
                           
                          </a>
                        </div>
                        {/* End Heading */}

                        {/* List */}
                        <ul className="flex flex-col">
                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                              Hello world
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                               
                              </span>
                            </a>
                          </li>

                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                              Hello world (parte 2)
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                              
                              </span>
                            </a>
                          </li>

                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                             Hello world (parte 3)
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                               
                              </span>
                            </a>
                          </li>
                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                              Hello world
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                               
                              </span>
                            </a>
                          </li>

                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                              Hello world (parte 2)
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                              
                              </span>
                            </a>
                          </li>

                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                             Hello world (parte 3)
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                               
                              </span>
                            </a>
                          </li>
                           <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                             Hello world (parte 3)
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                               
                              </span>
                            </a>
                          </li>
                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                              Hello world
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                               
                              </span>
                            </a>
                          </li>

                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                              Hello world (parte 2)
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                              
                              </span>
                            </a>
                          </li>

                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                             Hello world (parte 3)
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                               
                              </span>
                            </a>
                          </li>
                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                              Hello world
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                               
                              </span>
                            </a>
                          </li>

                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                              Hello world (parte 2)
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                              
                              </span>
                            </a>
                          </li>

                          <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                             Hello world (parte 3)
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                               
                              </span>
                            </a>
                          </li>
                           <li className="py-2 first:pt-0 last:pb-0 first:border-t-0 border-t border-neutral-800">
                            <a
                              className="group flex items-center gap-x-2 font-medium text-sm text-neutral-200 hover:text-[#ff0] focus:text-[#ff0] focus:outline-hidden"
                              href="#"
                            >
                              <span className="size-1 bg-[#ff0] rounded-full"></span>
                             Hello world (parte 3)
                              <span className="ms-auto size-6 flex shrink-0 justify-center items-center">
                               
                              </span>
                            </a>
                          </li>
                        </ul>
                        {/* End List */}
                      </div>
                      {/* End Col */}

                    
                      {/* End Col */}
                    </div>
                    {/* End Grid */}

                  
                  </div>
                </div>
                {/* End Dropdown Menu */}
              </div>
              {/* End Dropdown Link */}
            </div>
          </div>
          {/* End menu toogle */}
        </nav>
      </header>
 
  );
};
