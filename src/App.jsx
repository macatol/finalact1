import { useState } from 'react'
import HTTPMethodsDemo from "./components/HTTPMethodsDemo.jsx";

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <HTTPMethodsDemo />

    </>
  )
}

export default App
