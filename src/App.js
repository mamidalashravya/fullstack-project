import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from './components/HomePage';
import Footer from './components/FooterPage';
import FoodCartPage from './components/FoodCartPage';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
      <Route exat path="/" Component={Home} />
      <Route exact path="/cart" Component={FoodCartPage} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
