import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios(
      "https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population,languages,borders,maps,unMember,cca3"
    )
      .then((res) => setData(res.data))
      .catch((err) => console.log(err.message));
  }, []);


  return <Context.Provider value={data}>{children}</Context.Provider>;
};

export default ContextProvider;
