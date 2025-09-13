import About from './Components/About/About.jsx';
import Hero from './Components/Hero/Hero.jsx';
import Navbar from './Components/Navbar/Navbar.jsx';
import Programs from './Components/Programs/Programs.jsx';
import Title from './Components/Title/Title.jsx';
import Campus from './Components/Campus/Campus.jsx';
import Testimonials from './Components/Testimonials/Testimonials.jsx';
import Contact from './Components/Contact/Contact.jsx';
import Footer from './Components/Footer/Footer.jsx';

function App() {
  return (
    <div>
      <Navbar />
      <Hero/>
      <div className="container">
          <Title subTitle='Our Programs' title='What we offers'/>
          <Programs/>
          <About />
          <Title subTitle="GALLERY" title='Campus Photos'/>
          <Campus/>
          <Title subTitle="TESTIMONAILS" title='What Student Says'/>
          <Testimonials/>
          <Title subTitle="Contact Us" title='Get in Touch'/>
          <Contact/>
          <Footer/>
      </div>
      
    </div>
  );
}

export default App;
