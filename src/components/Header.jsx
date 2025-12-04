import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { Context } from "../context/ContextProvider";
import All from "../pages/All";

const Header = () => {
  const contextData = useContext(Context);
  const countryData = contextData.map((i) => i.region);
  const resData = [...new Set(countryData)];
  return (
    <>
      <h1 className="title">Countries App</h1>

      <div className="countries-nav">
        <nav>
          <ul>
            <li>
              <NavLink to="/all">All</NavLink>
              {resData.map((i) => (
                <NavLink to={`/${i}`} key={i.cca3}>
                  {i}
                </NavLink>
              ))}
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Header;
