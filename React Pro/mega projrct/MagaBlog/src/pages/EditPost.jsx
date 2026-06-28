import React, { useState, useEffect, use }from 'react'
import  {Container,PostForm} from '../components'
import appwriteServices from '../appwrite/confg'
import { useParams, useNavigate} from 'react-router-dom'


export default function EditPost() {
    const [post, setPost] = useState({})
    const {path} = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (path){
            appwriteServices.getPost(path).then((post) => {
                if (post){
                    setPost(post)
                }
            }).catch((error) => {
                console.log(error)
            })
        }else{
            navigate('/')
        }

    }, [path, navigate])

    
  return post ? (
    <div className='py-8'>
        <Container>
            <PostForm {...post}/>
        </Container>
    </div>
  ) : null
  
}
