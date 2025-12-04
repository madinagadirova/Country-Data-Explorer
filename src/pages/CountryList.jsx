import React, { useContext } from "react";
import { Context } from "../context/ContextProvider";
import CountUp from "react-countup";
import { Link } from "react-router-dom";

const CountryList = ({ region }) => {
  const contextData = useContext(Context);
  const resData = region
    ? contextData.filter((i) => i.region === region)
    : contextData;
  return (
    <>
      <div className="countries-grid">
        {resData.map((country) => {
          return (
            <Link
              to={`/${country.cca3}`}
              className="country-card"
              key={country.cca3}
            >
              <img src={country.flags.png} alt={country.name.common} />
              <h2>{country.name.common}</h2>
              <p>
                {country.capital && country.capital.length > 0 ? (
                  <span>Capital: {country.capital.join(", ")}</span>
                ) : (
                  <span>This country has no capital.</span>
                )}
              </p>
              <p>
                Population:
                <span>
                  <CountUp
                    end={country.population}
                    duration={2}
                    separator=","
                  />
                </span>
              </p>
            </Link>
          );
        })}
      </div>
    </>
  );
};

export default CountryList;
