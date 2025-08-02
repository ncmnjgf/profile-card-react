import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProfileCards from './profileCard'

function App() {

  return (
    // today we are learning about the props in react 

    <div className='app'>
      <h1>Team Members</h1>
      <div>
        <ProfileCards 
        name="Ddaso Bandgar"
        role="Full stack Developer"
        image="img.jpeg"
        />
        <ProfileCards
          name="Sara Ali"
          role="UI/UX Designer"
          image="https://randomuser.me/api/portraits/women/65.jpg"
        />
        <ProfileCards
          name="Rahul Mehta"
          role="React Developer"
          image="https://randomuser.me/api/portraits/men/75.jpg"
        />
      </div>


    </div>

  )
}

export default App;