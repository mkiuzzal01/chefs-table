import Navigation_bar from "./component/Navigation_bar/Navigation_bar";
import Banner from "./component/Banner/Banner";
import Recipes from "./component/Recipes/Recipes";
import Foods_cart from "./component/Foods_cart/Foods_cart";
import Want_to_cook from "./component/Want_to_cook/Want_to_cook";
import Footer from "./component/Footer/Footer";
import "./App.css";
import { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {
  return (
    <>
      <header className="max-w-[1320px] m-auto px-3">
        <nav>
          <Navigation_bar></Navigation_bar>
        </nav>
        <Banner></Banner>
      </header>
    </>
  );
}

export default App;