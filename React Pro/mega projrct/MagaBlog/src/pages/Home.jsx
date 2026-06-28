import React, { useState, useEffect, }from 'react'
import appwriteServices from '../appwrite/confg'
import { Container, PostCard } from '../components'

function Home() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        appwriteServices.getPosts([]).then((posts) => {
            if (posts){
                setPosts(posts.documents)
            }
        } )
    },
    [])
    if (posts.length === 0) {return (
        <div className='w-full py-8 text-center'>
            <Container> 
                <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                    <div className='mb-4'>
                        <h1 className='text-2xl font-bold text-gray-700'
                        >No Posts Found</h1>
                    </div>
                </div>
            </Container>
        </div>
    )
    }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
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

export default Home