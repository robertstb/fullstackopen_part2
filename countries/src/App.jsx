import { useState, useEffect } from 'react'
import axios from 'axios'
import Countries from './components/Countries'

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState('');
  const [allCountries, setAllCountries] = useState([])

  useEffect(() => {
    axios
    .get('https://studies.cs.helsinki.fi/restcountries/api/all')
    .then(response => {
        setAllCountries(response.data)
        setCountries(response.data)
  })}, [])

  useEffect(() => {
    const filtered = allCountries.filter(country =>
      country.name.common.toLowerCase().includes(search.toLowerCase())
    );
    setCountries(filtered);
  }, [search, allCountries]);


   const handleOnSearch = (event) => {
    setSearch(event.target.value);
  };
  
  return (
    <>
      <form>
        <label>Find countries: </label>
        <input type="search" onChange={handleOnSearch}/> 
      </form>
      <div>
        <Countries countries={countries} onButtonClick={setCountries}/>
      </div>
    </>
  )
}

export default App