
import { Suspense } from 'react'
import './App.css'
import DaisyNav from './Components/DaisyNav/DaisyNav'
import NavBar from './Components/NavBar/NavBar'
import PricingOption from './Components/PricingOptions/PricingOption';
import ResultCharts from './Components/ResultsChart/ResultCharts';


const pricingPromise = fetch("pricingData.json").then(res => res.json());
function App() {

  return (
    <>
    <header>
      <NavBar></NavBar>
      {/* <DaisyNav></DaisyNav> */}
    </header>
    <main>
        <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
          <PricingOption pricingPromise={pricingPromise}></PricingOption>
        </Suspense>
        <ResultCharts></ResultCharts>
    </main>
    </>
  )
}

export default App
