import React, { useState } from "react";
import { Link } from "react-router-dom";  // Import Link for routing
import "./StyleHeader.css";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openNavigation = () => {
    setIsOpen(true);
  };

  const closeNavigation = () => {
    setIsOpen(false);
  };

  // Menu list with path for routing
  const menuList = [
    { id: 1, className: "football", text: "كرة القدم", path: "/football" },
    { id: 2, className: "Basketball", text: "كرة السلة", path: "/basketball" },
    { id: 3, className: "Volleyball", text: "كرة الطائرة", path: "/volleyball" },
    { id: 4, className: "handball", text: "كرة اليد", path: "/handball" },
    { id: 5, className: "Tennis", text: "تنس الطاولة", path: "/tennis" },
    { id: 6, className: "swimming", text: "السباحة", path: "/swimming" },
  ];

  return (
    <div>
      <div id="mainbox" onClick={openNavigation}>
        &#9776;
      </div>
      {isOpen && (
        <div id="list">
          <span id="close-btn" onClick={closeNavigation}>
            &times;
          </span>
          <ul>
            {menuList.map((item) => (
              <li key={item.id}>
                {/* Use Link to navigate between pages */}
                <Link to={item.path} className={item.className}>
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Header;
