import './App.css';
import './components/Variables.css';

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Areas from './components/Areas';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Coment from './components/Coment';



function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Services />
      <Coment />
      <Areas />
      
      <Contact />
      <Footer />
    </div>
  );
}

export default App;