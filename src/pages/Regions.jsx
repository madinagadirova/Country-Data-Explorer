import React from "react";
import CountryList from "./CountryList";

const Regions = ({ region }) => {
  return (
    <>
      <CountryList region={region} />
    </>
  );
};

export default Regions;
