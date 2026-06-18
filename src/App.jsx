import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import FilmPage from './pages/FilmPage'

import './App.css'
import DefaultLayout from './layouts/DefaultLayout'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route index path="/" element={<HomePage />} />
            <Route path="/films/:id" element={<FilmPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
