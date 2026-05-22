import React from "react";
import Navbar from '../navbar/Navbar';
import Nutrition from "../nutrition/Nutrition";
import Nutrients from "../nutrition/Nutrients";
import Bmi from "../nutrition/Bmi";
function Home() {
  return (
    <div dir="ltr">
    <Navbar/>
    <Nutrition/>
    <Nutrients/>
    <Bmi/>

    </div>

  );
}

export default Home;