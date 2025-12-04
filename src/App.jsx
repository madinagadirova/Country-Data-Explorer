import React, { useContext } from "react";
import { Context } from "./context/ContextProvider";
import { Route, Routes } from "react-router-dom";
import CountryDetails from "./pages/CountryDetails";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Regions from "./pages/Regions";
import All from "./pages/All";

const App = () => {
  const contextData = useContext(Context);
  const countryData = contextData.map((item) => item.region);
  const resData = [...new Set(countryData)];
  console.log(resData);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/:id" element={<CountryDetails />} />
        <Route path="/all" element={<All />} />
        {resData.map((item) => (
          <Route path={`/${item}`} element={<Regions region={item} />} />
        ))}
      </Routes>
      <Footer />
    </>
  );
};

export default App;
