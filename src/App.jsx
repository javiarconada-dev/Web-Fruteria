import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import WhyChooseUs from './components/WhyChooseUs'
import About from './components/About'
import OrderCTA from './components/OrderCTA'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="overflow-x-hidden w-full">
      <Navbar />
      <Hero />
      <Categories />
      <WhyChooseUs />
      <About />
      <OrderCTA />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
