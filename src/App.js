import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './Components/Pages/Home';
import Login from './Components/signin/Login';
import Register from './Components/signin/Register';
import Navbar from './Components/navbar/Navbar';
import Clubs from './Components/club/Clubs';
import Foodp from './Components/Pages/Foodp';
import Basketball from './Components/sports/Basketball';
import Football from './Components/sports/Football';
import Volleyball from './Components/sports/Volleyball';
import Tennis from './Components/sports/Tennis';
import Swimming from './Components/sports/Swimming';
import Handball from './Components/sports/Handball';
import ScrollToTopButton from './Components/sports/ScrollToTopButton';
import Cardn from './Components/cardn/Cardn';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollToTopButton />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/Foodp" element={<Foodp />} />

        
        <Route path="/sports" element={<Cardn />} />
        <Route path="/basketball" element={<Basketball />} />
        <Route path="/football" element={<Football />} />
        <Route path="/Volleyball" element={<Volleyball />} />
        <Route path="/Tennis" element={<Tennis />} />
        <Route path="/Swimming" element={<Swimming />} />
        <Route path="/Handball" element={<Handball />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
