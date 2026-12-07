

import './App.css'
import Navbar from './Components/NavBar/Navbar'
import HomeComponents from './Components/HomeComponents/HomeComponents'
import AboutComponent from './Components/AboutComponent/AboutComponent'
import GroupComponent from './Components/GroupComponent/GroupComponent'
import Footer from "./Components/Footer/Footer"
import { Routes,Route } from 'react-router-dom'
import GroupTrip from './Components/GroupTRip/GroupTrip'
import Navtrips from './Components/NavTrips/Navtrips'



function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/>
    
     <Routes>
      <Route path="/" element={<HomeComponents/>} />
       <Route path="/about" element={<AboutComponent/>} />
       <Route path='/explore/:id' element={<GroupTrip/>} />
       <Route path='/group-trips'  element={< Navtrips/>}/>
     </Routes>
     <Footer />
    </>
  )
}

export default App
