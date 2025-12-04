import React, { useContext } from "react";
import { Context } from "../context/ContextProvider";
import { Link, useParams } from "react-router-dom";
import CountUp from "react-countup";
import {FaMap} from "react-icons/fa"

const CountryDetails = () => {
  const dataDetails = useContext(Context);
  const { id } = useParams();

  if (!dataDetails.length) {
    return <h1>Loading....</h1>;
  }
  const country = dataDetails.find((i) => i.cca3 === id);

  console.log(country)
  return (
    <>
      <div className="country-card detail-card ">
        <img src={country.flags.png} alt={country.name.common} />
        <h2>{country.name.common}</h2>
        <p>Capital: {country.capital}</p>
        <p>
          Population:
          <CountUp end={country.population} duration={2} separator="," />
        </p>
        {country.unMember ? (
          <p>It is a UN member.</p>
        ) : (
          <p>It’s not a UN member.</p>
        )}
        <p>
          Languages:
          <span> {Object.values(country.languages).join(", ")}</span>
        </p>
        <p>
          Borders:
          {country.borders && country.borders.length > 0 ? (
            country.borders.map((item) => (
              <Link key={item} to={`/${item}`}>
              <span>  {item}</span>
              </Link>
            ))
          ) : (
            <span> No borders</span>
          )}
        </p>
        <p>
          <a target="_blank" href={country.maps.googleMaps}><FaMap size={30} /></a>
        </p>
      </div>
    </>
  );
};

export default CountryDetails;
