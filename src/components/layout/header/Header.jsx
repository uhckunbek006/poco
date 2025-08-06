import React from "react";
import "./Header.scss";
import headerlogo from "../../../assets/u-Shopper3Dtr-Photoroom.png";
import { FiSearch } from "react-icons/fi";
import { FaShoppingBag } from "react-icons/fa";
import { BsFillPersonFill } from "react-icons/bs";

const Header = () => {
  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <img src={headerlogo} alt="" />
          <div className="header--nav">
            <div className="header--nav__input">
              <input type="text" placeholder="Search Items" />
              <a>
                <FiSearch />
              </a>
            </div>
            <div className="header--nav__btn1">
              <a>
                <FaShoppingBag />
              </a>
              <button>0 Items Added</button>
            </div>
            <div className="header--nav__btn1">
              <a>
                <BsFillPersonFill />
              </a>
              <button>0 Items Added</button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
