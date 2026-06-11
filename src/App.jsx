import { useState } from "react"
import { Header } from "./components/header"
import { UserInput } from "./components/user"
import Results from "./components/result"

function App() {
  const [userInput ,setUserInput] = useState({
    initialInvestment: 1000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  })

  function handleChange (initialIdentifier , newValue) {
    setUserInput((prevUserInput) => {
      return {...prevUserInput,
      [initialIdentifier]: +newValue
      }
    })
  }
  return (
    <>
    <Header />
    <UserInput userInput={userInput} onChange={handleChange}/>
    <Results input={userInput} />
    </>
  )
}

export default App
