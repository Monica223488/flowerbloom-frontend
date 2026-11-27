import './App.css'
import {Routes, Route} from 'react-router-dom';
import Homepage from "./pages/Homepage/Homepage";
import PlantDetail from "./pages/PlantDetails/PlantDetails";
import Navigator from './components/Navigator/Navigator';

function App() {

    return (
        <div className="page-container">
            <Navigator/>

            <div>
                <Routes>
                    <Route path='/' element={<Homepage/>}/>
                    <Route path="/plants/:plantId" element={<PlantDetail/>}/>
                </Routes>
            </div>
        </div>
    )
}

export default App
