import { BrowserRouter, Routes , Route } from "react-router-dom"
import Clock from "./components/Clock/Clock"
import Stopwatch from "./components/Stopwatch/Stopwatch"
import Timer from "./components/Timer/Timer"

const App =()=>(
  <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Clock/>}/>
        <Route path="/stopwatch" element={<Stopwatch/>}/>
        <Route path="/timer" element={<Timer/>}/>
      </Routes>
    </BrowserRouter>
  </>
)
export default App