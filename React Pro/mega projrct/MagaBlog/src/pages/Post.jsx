import React, { useState, useEffect, use, } from 'react'
import appwriteServices from '../appwrite/confg'
import {Link, useParams, useNavigate} from 'react-router-dom'
import { Container, Button } from '../components'
import { useSelector } from 'react-redux'
import parse from 'html-react-parser'

export default function Post() {
    const {path} = useParams()
    const navigate = useNavigate()
    const [post, setPost] = useState(null)

    const userData = useSelector((state) => state.auth.userData)
     
    const isAuthor = post && userData ? post.userId === userData.$id : false
    
    useEffect(() => {
        if (path){
            appwriteServices.getPost(path).then((post) => {
                if (post)
                setPost(post);
                else navigate('/');
            });
        }else navigate

    }, [path, navigate])

    const deletePost = async () => {
        appwriteServices.deletePost(post.$id).then((status) => {
            if (status){
                appwriteServices.delete.file(post.featuredImage)
                navigate('/')
            }
        })
    }
    


  return post ? (
        <div className='py-8'>
            <Container>
                <div className='w-full flex justify-center mb-4 relative border rounded-2xl p-2'>
                    <img src={appwriteServices.getFilePreview(post.featuredImage)} 
                        alt={post.title} 
                        className='rounded-2xl'
                    />
                    {isAuthor && (
                        <div className='absolute right-6 top-6'>
                            <Link to={`/edit-post/${post.$id}`} className='text-blue-500 me-3'>
                                <Button
                                 bgColor='bg-white'
                                 textColor='text-blue-500'
                                 className='mr3'
                                 >
                                    Edit
                                </Button>
                            </Link>
                            <Button
                                onClick={deletePost}
                                bgColor='bg-red-500'
                                textColor='text-white'
                            >
                                Delete 
                            </Button>
                        </div>
                    )}
                </div>
                <div className='w-full flex flex-col justify-between bg-amber-100 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300'>
                    <h1 className='text-2xl font-bold text-gray-700'>
                        {post.title}
                    </h1>
                    <div className='mt-4'>
                        {parse(post.content)}
                    </div>
                
                </div>

            </Container>

        </div>
    ):null
} 
