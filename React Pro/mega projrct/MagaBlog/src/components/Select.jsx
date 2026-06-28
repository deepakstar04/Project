import React,{useId} from 'react'

function Select({ 
    options,
    label,
    id = useId(),
    className = '',
     ...props 
}, ref) {

  return (
    <div className='w-full'>
        {label && <label 
        htmlFor={id} 
        className='block mb-2 font-medium text-gray-700'>
        {label}</label>}
        <select 
        id={id} 
        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
        ref={ref}
        {...props}
        >
            {options?.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    </div>
  )
}

export default React.forwardRef(Select);