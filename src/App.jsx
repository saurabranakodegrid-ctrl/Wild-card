

import './App.css'
import Navbar from './Components/NavBar/Navbar'
import HomeComponents from './Components/HomeComponents/HomeComponents'
import AboutComponent from './Components/AboutComponent/AboutComponent'
import Footer from "./Components/Footer/Footer"
import { Routes,Route,useLocation } from 'react-router-dom'
import GroupTrip from './Components/GroupTRip/GroupTrip'
import Navtrips from './Components/NavTrips/Navtrips'
import CustomTrips from './Components/CustomTrips/CustomTrips'
import LOgin from './Components/Login/LOgin'
import Signup from './SIgnUp/Signup'
import Contact from './Components/Contact Us/Contact'



function App() {
  // const [count, setCount] = useState(0)
 const { pathname } = useLocation()
  return (
    <>
     <Navbar/>
    
     <Routes>
      <Route path="/" element={<HomeComponents/>} />
       <Route path="/about" element={<AboutComponent/>} />
       <Route path='/explore/:id' element={<GroupTrip/>} />
       <Route path='/group-trips'  element={< Navtrips/>}/>
       <Route path='/custom-trips'  element={<CustomTrips/>}/>
       <Route path='/login'  element={<LOgin/>}/>
       <Route path='/signup' element={<Signup/>}/>
       <Route path='/contact' element={<Contact/>} />
     </Routes>
   {pathname !== '/login' && pathname !== '/signup' && <Footer />}
    </>
  )
}

export default App
