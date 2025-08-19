import React from 'react'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import Tickets from './pages/Tickets'
import TravelForm from './pages/TravelForm '
import Hotel from './pages/Hotel'
import Kenya from './Details/Kenya'
import Ethiopia from './Details/Eithopia'
import Zanzibar from './Details/Zanzibar'
import Uganda from './Details/Uganda'
import Djibouti from './Details/Djibouti'
import SomaliCoast from './Details/Somali Coast'
import Explore from './components/Explore'
import AirplaneWebsite from './pages/About'
import About from './pages/About'
import { Contact } from './pages/Contact'


const App = () => {
  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/ticket" element={<Tickets />} />
      <Route path="/travel" element={<TravelForm />} />
      <Route path="/hotel" element={<Hotel />} />
      <Route path="/kenya" element={<Kenya />} />
      <Route path="/ethiopia" element={<Ethiopia />} />
      <Route path="/zanzibar" element={<Zanzibar />} />
      <Route path="/uganda" element={<Uganda />} />
      <Route path="/djibouti" element={<Djibouti />} />
      <Route path="/somalia" element={<SomaliCoast />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>} />
    </Routes>
    </>
  )
}

export default App