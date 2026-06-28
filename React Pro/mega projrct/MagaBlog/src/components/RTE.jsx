import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'

export default function RTE({name, control, lebel, defaultValue=""}) {

  return (
    <div className='w-full'>
        {lebel && <label 
        htmlFor={name} 
        className='block mb-2 font-medium text-gray-700'>
        {lebel}</label>}
        
        <Controller
        control={control}
        name={name || "content"}
        
        render={({field: {onChange, onBlur, value }}) =>(
            <Editor
            initialValue={defaultValue}
            init={{
                height: 500,
                menubar: true,
                plugins: [
                    'advlist autolink lists link image charmap print preview anchor',
                    'searchreplace visualblocks code fullscreen',
                    'insertdatetime media table paste code help wordcount'
                ],
                toolbar: 'undo redo | formatselect | ' +
                'bold italic backcolor | alignleft aligncenter ' +
                'alignright alignjustify | bullist numlist outdent indent | ' +
                'removeformat | help',
                content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
            }}
            onEditorChange={onChange}
            />
        )}
        >

        </Controller>
    </div>
  )
}
