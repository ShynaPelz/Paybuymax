import { Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Learn from "./Pages/Learn";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import Faq from "./Pages/Faq";
import Footer from "./Components/Footer";

const App = () => {
    return ( 
        <div>
            <Navbar />
            <Routes>
                <Route index element={<Home />} />
                <Route path="/home" element={<Home />} /> 
                <Route path="/learn" element={<Learn />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<About />} />
                <Route path="/faq" element={<Faq />} />
            </Routes>
            <Footer />
        </div>
    );
}
 
export default App;