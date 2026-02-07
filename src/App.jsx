import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/login/Login.jsx'
import LikeButton from './LikeButton/LikeButton.jsx'
import TodoList from './TodoList.jsx'
import LotteryTicket from './LotteryTicket.jsx'

function App() {
  return (
    <>
    <h1>States in React</h1>
      <LotteryTicket />
    </>
  )
}

export default App;
