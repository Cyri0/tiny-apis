import { BrowserRouter, Route, Routes } from "react-router-dom"
import FoxPage from "./pages/FoxPage"
import ChuckPage from "./pages/ChuckPage"
import DuckPage from "./pages/DuckPage"

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="" element={<FoxPage />} />
          <Route path="/chuck" element={<ChuckPage />} />
          <Route path="/duck" element={<DuckPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App