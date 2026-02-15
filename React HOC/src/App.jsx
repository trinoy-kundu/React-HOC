import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ClickCounter from './Components/ClickCounter'
import HoverCounter from './Components/HoverCounter'

function App() {

  return (
    <>
      <ClickCounter />
      <HoverCounter />
    </>
  )
}

export default App
