import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Link } from 'react-router-dom'; // Import Link
import './Cardn.css';
import Tennis from '../sports/Tennis';
import Basketball from '../sports/Basketball';
import Football from '../sports/Football';
import Handball from '../sports/Handball';
import Swimming from '../sports/Swimming';
import Volleyball from '../sports/Volleyball';

// Sports data
const sportPics = [
  { img: "/assets/images/imgs/basketball.jpg", name: "Basketball" },
  { img: "/assets/images/imgs/football.jpg", name: "Football" },
  { img: "/assets/images/imgs/handball (2).jpg", name: "Handball" },
  { img: "/assets/images/imgs/swimming.jpg", name: "Swimming" },
  { img: "/assets/images/imgs/tennis.jpg", name: "Tennis" },
  { img: "/assets/images/imgs/volleyball.jpg", name: "Volleyball" },
];

const Cardn = () => {
  return (
    <div className="cards">
      {sportPics.map((sport, index) => (
        <div className="sport-card" key={index}>
          <Link to={`/${sport.name.toLowerCase()}`} className="sport-link">
            <img src={sport.img} alt={sport.name} />
            <div className="overlay">
              <button className="go-to-know" type="button">
                {sport.name}
              </button>
            </div>
          </Link>
        </div>
      ))}

    </div>
  );
};

export default Cardn;
