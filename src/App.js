import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Nabar.jsx";
import Footer from "./components/Footer/Footer.jsx";

import Home from './page/Home/Home.jsx';
import About from "./page/About/About.jsx";
import Contact from "./page/Contact/Contact.jsx";
import Myfav from "./page/Myfav/Myfav.jsx";
import Myplaylist from "./page/Myplaylist/Myplaylist.jsx";
import Login from "./page/Login/Login.jsx";
import LogoutButton from "./page/Logout/Logout.jsx";
import Category from "./page/Home/Category.jsx";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/myfav" element={<Myfav />} />
        <Route path="/playlist" element={<Myplaylist />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<LogoutButton />} />
        <Route path="/category/:name" element={<Category />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
