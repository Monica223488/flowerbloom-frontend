import './App.css'
import { Routes, Route } from 'react-router-dom';
import Homepage from "./pages/Homepage/Homepage.jsx";
import PlantDetail from "./pages/PlantDetails/PlantDetails.jsx";

function App() {

  return (
    <div className="page-container">
        <Routes>
            <Route path='/' element={<Homepage/>}/>
            <Route path="/plants/:plantId" element={<PlantDetail />} />
        </Routes>
    </div>
  )
}

export default App
