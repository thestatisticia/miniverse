import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Split from './pages/Split'
import Tip from './pages/Tip'
import Discover from './pages/Discover'
import { useAutoConnect } from './hooks/useAutoConnect'

function App() {
  useAutoConnect()

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/split" element={<Split />} />
        <Route path="/tip" element={<Tip />} />
        <Route path="/discover" element={<Discover />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
