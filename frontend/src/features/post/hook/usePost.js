import { createPost, getFeed, likePost, unlikePost } from '../services/post.api'
import { useContext, useEffect } from 'react'
import { PostContext } from '../post.context.store'


export const usePost = () => {
    
    const context = useContext(PostContext)

    const { loading, setLoading, feed, setFeed, post, } = context
    
    const handleGetFeed = async () => {
        setLoading(true)
        const data = await getFeed()
        setFeed(data.posts)
        setLoading(false)
    }

    const handleCreatePost = async (imageFile, caption) => {
        setLoading(true)
        const data = await createPost(imageFile, caption)
        setFeed([data.post, ...feed])
        setLoading(false)
    }

    const handleLike = async (post) => {
        setLoading(true)
        const data = await likePost(post)
        await handleGetFeed()
        setLoading(false)
    }
    
    const handleUnlike = async(post) => {
        setLoading(true)
        const data = await unlikePost(post)
        await handleGetFeed()
        setLoading(false)
    }

    useEffect(() => {
        handleGetFeed()
    }, [])

    return { loading, feed, post, handleGetFeed, handleCreatePost, handleLike, handleUnlike }
    
}