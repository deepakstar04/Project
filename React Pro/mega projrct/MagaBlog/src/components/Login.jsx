import React,{useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import {login as authLogin} from '../store/authSlice'
import {useDispatch} from 'react-redux'
import {Button, Input, Logo} from './index'
import authService from '../appwrite/auth'
import {useForm} from 'react-hook-form'

function Login() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const {register, handleSubmit} = useForm() 
    const [error, setError] = useState('')

    const login = async(data) => {
        setError('')
        try {
            const session = await authService.login(data)
            if (session) {
                const userData = await authService.getCurrentUser()
                if (userData) dispatch(authLogin(userData));
                navigate('/')
            }
        } catch (error) {
            setError(error.message)
            
        }
    }


  return (
    <div className='flex justify-center items-center h-screen w-full'>
        <div className={`mx-auto w-full max-w-xs p bg-amber-100 rounded-lg shadow-md`}
        >
            <div className='mb-2 flex justify-center'>
                <span className='text-2xl font-bold'>
                    <Logo width={50} height={50} />
                </span>

            </div>
            <h2 className='text-center text-2xl font-bold leading-tight'>Login to your account</h2>
            <p className='mt-2 text-center text-base text-black/60'>
                Don't have an account?
                <Link to='/sigup'
                className='font-medium text-primary-600 transition-all duration-200 hover:underline'
                
                >
                 Sign Up
                </Link>
            </p>
            {error && <p className='text-red-500 -mt-8 text-center'>{error}</p>}
             <form onSumbit={handleSubmit(login)} className='mt-8'>
                <div className='space-y-5' >
                    <Input
                     lebel="Email"
                     type="email"
                     placeholder="Email"
                    {...register('email',
                        {required:true, 
                         validate: {
                            matchPatern: (value) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value) ||
                            "email address must be valid",
                         

                         }
                        }
                    )}
                    />
                    <Input
                         lebel="Password"
                        type="password"
                        placeholder="Password"
                        {...register('password',
                        {required:true, }
                        )}
                    />
                    <Button type='sumbit'
                     className='w-full'
                     >
                        Login 
                    </Button>
                </div>
            </form>
        </div>
    </div>

  )
}

export default Login