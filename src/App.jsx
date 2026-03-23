// libraries
import { useState } from "react"
// css
import './App.css'
// components
import Search from "./components/search"
import Results from "./components/results"
import DisplayWeather from "./components/displayWeather"

function App() {

  const [searchQuery, setSearchQuery] = useState('')
  const [city, setCity] = useState('')
  const [bg, setBg] = useState('')

  return (
    <div className={bg}>
      {/* search bar */}
      <Search setSearchQ={setSearchQuery} setCity={setCity} />

      {
        searchQuery ? 
          <div id="container">
            {/* search results */}
            {searchQuery && !city ? <Results query={searchQuery} setCity={setCity} /> : ''}
            {/* weather display */}
            {city ? <DisplayWeather city={city} setBg={setBg} />: ''}
          </div>
        :
        <></>
      }
    </div>
  )
}

export default App
