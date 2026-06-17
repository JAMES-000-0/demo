import Header from './components/Header'
import Hero from './components/Hero'
import Mission from './components/Mission'
import Ministries from './components/Ministries'
import LatestUpdates from './components/LatestUpdates'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Mission />
        <Ministries />
        <LatestUpdates />
        <CallToAction />
      </main>
      <Footer />
    </>
  )
}

export default App
