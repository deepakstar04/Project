import React, { useState, useEffect,} from 'react'
import appwriteServices from '../appwrite/confg'
import { Container, PostCard } from '../components'


export default function AllPost() {
    const [posts, setPosts] = useState([])
    useEffect(() => {

    },
    [])
    appwriteServices.getPosts([]).then((posts) => {
        if (posts){
            setPosts(posts.documents)
        }
    }).catch((error) => {
        console.log(error)
    }
    
    )
  return (
    <div className='w-full py-8'>
        <Container>
            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
            {posts.map((post) => (
                <div key={post.$id} {...post} 
                className='mb-4'>
                    <PostCard {...post}/>
               </div>
            ))}
            </div>
        </Container>
    </div>
  )
}
