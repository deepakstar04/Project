import React, { useState, useEffect} from 'react'
import {useDispatch as useDespatch} from 'react-redux'
import './App.css'
import authService from './appwrite/auth'
import {login, logout} from './store/authSlice';
import { Header, Footer} from './components'
import { Outlet } from 'react-router-dom';


function App() {
  const [logding, setLoading] = useState(true)

  const dispatch = useDespatch()

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({userData}))
        }else {
          dispatch(logout())
        }
      })
      .catch((error) => {
        console.log(error)
      })
      .finally(() => setLoading(false))

  }, [])

  return !logding ? (
    <div className="min-h-screen flex flex-wrap content-between bg-gray-400">
      <div className='w-full block' >
        <Header/>
        <main>
         Tood: <Outlet />
        </main>
        <Footer/>
      </div>
    </div>
  ) : null
}

export default App
