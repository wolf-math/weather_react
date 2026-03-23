import { useEffect } from "react"
import { useState } from "react"

const apiKey = import.meta.env.VITE_OPEN_WEATHER_API_KEY

async function searchLocation(loc) {
  const response = await fetch(
    `http://api.openweathermap.org/geo/1.0/direct?q=${loc}&appid=${apiKey}&limit=5`
  );
  const data = await response.json();
  return data;
}

export default function Results ({query, setCity}) {

  const [queryResults, setQueryResults] = useState([])

    useEffect(() => {
      async function getData() {
      const res = await searchLocation(query)
      setQueryResults(res)
      }

      if (query) {
        getData()
      }
    }, [query])

  const selectCity = cityObj => {
    setCity({lat: cityObj.lat, lon: cityObj.lon})
  }

  return (
    <>
      <h1>Search for {query} </h1>
      {
        queryResults.map( result => (
          <h2 key={result.lat + result.lon} onClick={() => selectCity(result)}>{result.name}, {result?.state}</h2>
        ))
      }
    </>
  )
}