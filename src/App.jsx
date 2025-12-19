import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Docs from './pages/Docs'
import Pricing from './pages/Pricing'
import SignIn from './pages/SignIn'
import Welcome from './pages/welcomepage'
import GetStarted from './pages/GetStarted'
import Contact from './pages/Contact'

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/docs" element={<Docs/>} />
      <Route path="/pricing" element={<Pricing/>} />
      <Route path="/signin" element={<SignIn/>} />
      <Route path="/get-started" element={<GetStarted/>} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="*" element={<SignIn />} />
    </Routes>
  )
}
