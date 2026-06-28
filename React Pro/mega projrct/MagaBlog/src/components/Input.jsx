import React,{useId} from 'react'

const input = React.forwardRef( function Input({ 
    label, 
    type = 'text',
    id = useId(), 
    className = '',
     ...props 
},ref) {
   
    return  
     (
        <div className='w-full'>
        {label && <label 
        htmlFor={id} 
        className='block mb-2 font-medium text-gray-700'>
        {label}</label>}
        <input 
        id={id} 
        type={type}
        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
        ref={ref}
        {...props}
        />
        </div>
     )
})
export default input