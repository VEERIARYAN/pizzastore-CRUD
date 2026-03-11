import Menu from "./Components/Menu";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import Services from "./Components/Services";
import Pizza_items from "./Components/Pizza_items";
import AboutUs from "./Components/AboutUs";
import ContactUs from "./Components/ContactUs";
import {Routes , Route } from 'react-router-dom';
import Addnewitems from "./Components/Addnewitems";
import Updateitems from "./Components/Updateitems";
import Login from "./Components/login";


function App(){
  return(
    <>
    <Menu/>

    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Pizza_items" element={<Pizza_items/>}/>
        <Route path="/Services" element={<Services/>}/>
        <Route path="/AboutUs" element={<AboutUs/>}/>
        <Route path="/ContactUs" element={<ContactUs/>}/>
        <Route path="/Addnewitems" element={<Addnewitems/>}/>
        <Route path="/Updateitems/:id" element={<Updateitems/>}/>
        <Route path="/Login" element={<Login/>}/>
        
    </Routes>

    <Footer/>
    </>
  )
}


export default App;