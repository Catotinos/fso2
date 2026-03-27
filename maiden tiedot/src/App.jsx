import { useState, useEffect } from 'react'
import serverdata from "./server.jsx"

const App = () => {
  const [countries, setCountries] = useState([])
  const [name, setName] = useState('')
  const [curcountry, setCurcountry] = useState(null)
  const [namesToShow, setNamesToShow] = useState([])
  const [errorMessage, setErrorMessage] = useState(null)
  const [languages, setLanguages] = useState([])

  const Whattoshow = () =>{
    const filtered = countries.filter(country => country.name.common.toLocaleLowerCase().includes(name.toLocaleLowerCase()))
    if(filtered.length > 10){
      setNamesToShow([])
      setErrorMessage("Too many matches, specify another filter")
    }
    else if(filtered.length <= 10 && filtered.length >1){
      setNamesToShow(filtered)
      setErrorMessage(null)
    }else if(filtered.length == 1){
      setNamesToShow([])
      Showcountry(filtered[0])
      setErrorMessage(null)
    }
  }
  useEffect(Whattoshow, [name])

  const hook = () => {
  serverdata
    .getAll()
    .then(response => {
      setCountries(response)
    })
  } 
  useEffect(hook, [])

  const Showcountry = (country) => {
    const curlanguage = []
    setCurcountry(country)
    
    for (var key in country.languages) {
      curlanguage.push(country.languages[key])
    }
    setLanguages(curlanguage)
  }

  const Handlefilterinput = (event) => {
    setName(event.target.value)
  }

  return (
    <div>
      <h2>Countries</h2>
      <Filter filtervalue={name} filterinput={Handlefilterinput}/>
      <div>
        <Error message={errorMessage}/>
        <ul>
          {namesToShow.map(country => 
            <Show key={country.name.common} name={country.name.common} onClick={() => Showcountry(country)}/>
            )}
        </ul>
      </div>
      <div>
        <Info country={curcountry} languages={languages}/>
      </div>
    </div>
  )
}

const Error = (props) =>{
  if(props.message === null){
    return (null)
  }else{
    return(<p>{props.message}</p>)
  }
}

const Filter = (props) =>{
  return(
    <>
    filter shown with: <input value={props.filtervalue} onChange={props.filterinput}></input>
    </>
  )
}

const Show = (props) => {
  return (
    <li>
      {props.name}<button onClick={props.onClick}>Show</button>
    </li>
  )
}

const Info = (props) =>{
  const country = props.country
  const languages = props.languages
    
  if(props.country === null){
    return (<></>)
  }else{
    return(
      <div>
        <div>
          <h1>{country.name.common}</h1>
        </div>
        <div>
          <p>Capital {country.capital}</p>
          <p>Area {country.area}</p>
        </div>
        <div>
          <h2>Languages</h2>
          <ul>
            {languages.map(language =>
              <li key={language}>{language}</li>
            )}
          </ul>
        </div>
        <div>
          <img src={country.flags.png}></img>
        </div>
      </div>
      
    )
  }
}
export default App

