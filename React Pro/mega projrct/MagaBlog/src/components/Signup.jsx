import React,{useState} from 'react'
import authService from '../appwrite/auth'
import {Link, useNavigate } from 'react-router-dom'
import {login} from '../store/authSlice'
import { useDispatch } from 'react-redux'
import {Button, Input, Logo} from './index'
import { useForm} from 'react-hook-form'


function Signup() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const {register, handleSubmit} = useForm() 
    const [error, setError] = useState('')

    const create = async(data) => {
        setError('')
        try {
            const userData = await authService.createAccount(data)
            if (userData){
                const userData = await authService.getCurrentUser()
                if (userData)
                dispatch(login(userData));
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
            <h2 className='text-center text-2xl font-bold leading-tight'>Create an account</h2>
            <p className='mt-2 text-center text-base text-black/60'>
                Already have an account?
                <Link to='/login'
                className='font-medium text-primary-600 transition-all duration-200 hover:underline'
                >
                 Login
                </Link>
            </p>
            {error && <p className='text-red-500 -mt-8 text-center'>{error}</p>}

            <form onSumbit={handleSubmit(create)} className='mt-8'>
                <div className='space-y-5' >
                    <Input
                     lebel="Full Name: "
                     type="text"
                     placeholder="Enter Full Name"
                    {...register('name',
                        {required:true, }
                    )}
                    />

                    <Input
                     lebel="Email:"
                     type="email"
                     placeholder="Enter Your Email"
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
                     placeholder="Enter Your Password"
                    {...register('password',
                        {required: true, }
                        )}
                    />
                    <Button
                    type='sumbit'
                    className='w-full'
                    >
                        Create Account
                    </Button>                                        
                </div>

            </form>
            
        </div>
    
    </div>
  )
}

export default Signup