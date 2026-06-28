import React from 'react'
import { useDispatch } from 'react-redux'
import authServices from '../../appwrite/confg'
import { logout } from '../../store/authSlice'


function LogoutBtn() {
    const dispatch = useDispatch()
    const logoutHandler =  () => {
         authServices.logout().then(() => {
        dispatch(logout())
        })
    }

  return (
    <button
      onClick={logoutHandler}
      className='inline-block px-4 py-2 duration-200 hover:bg-red-600 rounded-4xl'
    >LogoutBtn</button>
  )
}

export default LogoutBtn