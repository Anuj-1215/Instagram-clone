import '../style/feed.scss'; 
import { usePost } from '../hook/usePost';
import { useEffect } from 'react';
import PostComponent from '../components/PostComponent';


const Feed = (idx) => {

  const { feed, handleGetFeed, loading } = usePost()
  
  useEffect(() => {
    handleGetFeed()
  }, [])

  if (loading || !feed) {
    return (<main> <h1>Feed is loading...</h1> </main>)
  }
  

  return (
      <main className="feed-page">
          <div className="feed">
              <div className="posts">
          {feed.map(post => {
                    return <PostComponent key={idx} user={post.user} post={post} />
                  })}
              </div>
          </div>
    </main>
  )
}

export default Feed
