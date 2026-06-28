import React from 'react'
import appwriteServices from '../appwrite/confg'
import { Link } from 'react-router-dom'

export default function PostCard(
    {$id, title, content, featuredImage}) {
  return (
    <Link to={`/posts/${$id}`} className="">
        <div className="w-full h-full flex flex-col justify-between bg-amber-100 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <img src={appwriteServices.getFilePreview(featuredImage)} alt={title} className='w-full h-48 object-cover rounded-lg mb-4 '/>
            <h2>{title} </h2>
            <p>{content}</p>
        </div>
    </Link>
  )
}
