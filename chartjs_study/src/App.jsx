import { useState } from 'react'
import './App.css'
import LineComponent from './components/LineComponent'
import BarComponent from './components/BarComponent'
import PieComponent from './components/PieComponent'
import LiveChart from './components/LiveChart'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
        <LineComponent/>
        <BarComponent/>
        <PieComponent/>
        <LiveChart />
        
        
     
     
    </>
  )
}

export default App
