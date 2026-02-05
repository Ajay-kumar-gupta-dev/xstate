import React, { useEffect, useState } from "react";
import  "./CitySelector.css";

const CitySelector = () => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [error, setError] = useState("");

  // Countries
  useEffect(() => {
    fetch("https://location-selector.labs.crio.do/countries")
      .then((res) => res.json())
      .then(setCountries)
      .catch(() => setError("Error fetching countries"));
  }, []);

  // States
  useEffect(() => {
    if (!selectedCountry) return;

    fetch(
      `https://location-selector.labs.crio.do/country=${selectedCountry}/states`
    )
      .then((res) => res.json())
      .then((data) => {
        setStates(data);
        setSelectedState("");
        setCities([]);
        setSelectedCity("");
      })
      .catch(() => setError("Error fetching states"));
  }, [selectedCountry]);

  // Cities
  useEffect(() => {
    if (!selectedState) return;

    fetch(
      `https://location-selector.labs.crio.do/country=${selectedCountry}/state=${selectedState}/cities`
    )
      .then((res) => res.json())
      .then((data) => {
        setCities(data);
        setSelectedCity("");
      })
      .catch(() => setError("Error fetching cities"));
  },[selectedState, selectedCountry]); 

  return (
    <div className="container">
      <h2>Select Location</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="row">
        <select
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          className="dropdown"
        >
          <option value="">Select Country</option>
          {countries.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <select
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          disabled={!selectedCountry}
          className= "dropdown"
        >
          <option value="">Select State</option>
          {states.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          disabled={!selectedState}
          className="dropdown"
        >
          <option value="">Select City</option>
          {cities.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* REQUIRED FOR CYPRESS TEST */}
      {selectedCountry && selectedState && selectedCity && (
        <div>
          You selected {selectedCity}, {selectedState}, {selectedCountry}
        </div>
      )}
    </div>
  );
};

export default CitySelector;

