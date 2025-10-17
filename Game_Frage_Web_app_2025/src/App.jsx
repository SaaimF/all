import React from 'react'
import Container from './Components/Container'
import { RouterProvider } from 'react-router-dom'
import { router } from './Config/Router/Router'
import { Toaster } from 'react-hot-toast'

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  )
}

export default App