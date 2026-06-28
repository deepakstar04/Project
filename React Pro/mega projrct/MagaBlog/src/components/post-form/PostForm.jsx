import React,{useCallback} from 'react'
import { useForm } from 'react-hook-form'
import {Button, Input, Select, RTE} from '../index'
import appwriteServices from '../../appwrite/confg'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function PostForm({post}) {
    const {register, handleSubmit, watch, setValue, control, getValues,} =useForm ({
        defaultValues:{
            title: post?.title || "",
            path: post?.$id || "",
            featuredImage: post?.featuredImage || "",
            content: post?.content || "",
            status: post?.status || "active",
            category: post?.category || "",
        }
        
    })

    const navigate = useNavigate()
    const userData = useSelector((state) => state.user.userData)

    const  sumbit = async (data) => {
        if (post){
           const file = data.image[0] ? appwriteServices.uploadFile(data.image[0]):null
            
            if (file) {
                appwriteServices.deleteFile(post.featuredImage)
            }

            const dbPost = await appwriteServices.updatePost(post.$id,{
                ...data,
                featuredImage: file ? file.$id : undefined,
                
                if(dbPost){
                    navigate(`/posts/${dbPost.$id}`)
                }
            
            })
        }else{
            const file = await appwriteServices.uploadFile(data.image[0])
            
            if (file) {
                const flieId =file.$id
                data.featuredImage = flieId
                const dbPost = await appwriteServices.createPost({
                    ...data,
                    userId: userData.$id,
                })
                if (dbPost){
                    navigate(`/posts/${dbPost.$id}`)
                }
            }

        }
    }

    const pathTransform = useCallback((value) => {

        if (value && typeof value === 'string') {
            return value.trim().toLowerCase().replace(/\s+/g, '-')
            return ""

        }
    }, [])

    React.useEffect(() => {
            const subscription = watch((value, {name}) => {
                if (name === 'title'){
                    setValue('path', pathTransform(value.title,
                        {
                            shouldValidate: true,
                            shouldDirty: true,
                        }
                    ))
                }
            })

        return () => subscription.unsubscribe()

    }, [watch, pathTransform, setValue])


  return (
    <form onSubmit={handleSubmit(sumbit)} className='flex flex-weap'>
        <div className='w-2/3 px-2'>
            <Input
            label="Title"
            type="text"
            placeholder="Title"
            className='mb-4'
            {...register('title', {required: true})}

            />
            <Input
            label="Path"
            type="text"
            placeholder="Path"
            className='mb-4'
            {...register('path', {required: true})}
            onInput={(e)=> {
                setValue('path', pathTransform(e.currentTarget.value),{
                    shouldValidate: true,
                    shouldDirty: true,})

                }}
        
            />
            <RTE
                label="Content"
                name="content"
                control={control}
                defaultValue={getValues("content")}
            />
        </div>
        <div className='q-1/3 px-2'>
            <Input
                label='feature Image :'
                type='file'
                accept='image/*'
                className='mb-4'
                {...register('image',{required: !post})}
            />
            {post && (
                <div className='w-full mb-4'>
                    <img 
                    src={appwriteServices.getFilePreview(post.featuredImage)} 
                    alt={post.title} 
                    className='w-full h-48 object-cover rounded-lg'
                    />
                </div>
            )}
            <Select
                label="Status"
                Options={["active", "draft","inactive"]}
                className='mb-4'
                {...register('status', {required: true})}
            />
            <Button
            type='sumbit'
            bgColor={post ? 'bg-blue-500' : undefined}    
            className='w-full'>
                {post ? 'Update' : 'Sumbit'}
            </Button>
        </div>
    </form>
  )
}
export default PostForm