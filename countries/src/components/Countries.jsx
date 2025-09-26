import Country from './Country'

const Countries = ({countries, onButtonClick}) => {

    if (countries.length > 10) return (<p>Too many matches, specify another filter</p>)
    else if (countries.length >= 2 && countries.length <= 10) return (
      <>
        <ul>
          {countries.map((country, index) => <li key={index}>{country.name.common} <button onClick={() => onButtonClick([country])}>Show</button></li>)}
        </ul>
      </>
    )
    else if (countries.length === 1) return (
    <>
      <Country country={countries[0]}/>
    </> 
    )
    else return <p>No country available</p>
}

export default Countries