import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import {createBrowserRouter , RouterProvider} from 'react-router-dom';
// import About from './Components/About/About.jsx';
// import Hero from './Components/Hero/Hero.jsx';
// import Navbar from './Components/Navbar/Navbar.jsx';
// import Programs from './Components/Programs/Programs.jsx';
// import Title from './Components/Title/Title.jsx';
// import Campus from './Components/Campus/Campus.jsx';
// import Testimonials from './Components/Testimonials/Testimonials.jsx';
// import Contact from './Components/Contact/Contact.jsx';


// const router = createBrowserRouter([
//   {
//     path:"/",
//     element:(
//       <>
//       <Navbar/>
//       <Hero/>
//       </>
//     )
//   },
//    {
//     path:"/program",
//     element:(
//       <>
//       <Navbar/>
//       <Programs/>
//       </>
//     )
//   },
//   {
//     path:"/about",
//     element:(
//       <>
//       <Navbar/>
//       <About/>
//       </>
//     )
//   },
//    {
//     path:"/campus",
//     element:(
//       <>
//       <Navbar/>
//       <Campus/>
//       </>
//     )
//   },
//    {
//     path:"/testimonails",
//     element:(
//       <>
//       <Navbar/>
//       <Testimonials/>
//       </>
//     )
//   },
//    {
//     path:"/contact",
//     element:(
//       <>
//       <Navbar/>
//       <Contact/>
//       </>
//     )
//   }
// ]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <App/>
    {/* <RouterProvider router={router}/> */}
  </StrictMode>,
)
