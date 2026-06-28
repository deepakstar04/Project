import React from 'react'
import { createRoot} from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from './pages/Home.jsx'
import { AuthLayout, Login } from './components/index.js'

import AddPost from './pages/AddPost'
import AllPost from './pages/AllPost'
import EditPost from './pages/EditPost'
import Post from './pages/Post'
import Signup from './pages/Signup'


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children:[
      {
        path:'/',
        element: <Home />
      },
      {
        path:'/login',
        element:(
          <AuthLayout authentication={false}>
            <Login />
          </AuthLayout>
        )
      },
      {
        path:'/signup',
        element: (
          <AuthLayout authentication={false}>
            <Signup />
          </AuthLayout>
        )
      },
      {
        path:'/all-posts',
        element:(
          <AuthLayout authentication={" "}>
            <AllPost />
          </AuthLayout>
        )
      },
      {
        path:'/add-post',
        element:(
          <AuthLayout authentication={""}>
            <AddPost />
          </AuthLayout>
        )
      },
      {
        path:'/edit-post/:path',
        element:(
          <AuthLayout authentication={""}>
            <EditPost />
          </AuthLayout>
        )
      },
      {
        path:'/posts/:path',
        element:<Post />
      }

    ]
  },
  
])

if (process.env.NODE_ENV === 'development') {

}
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
)
