import '../style/feed.scss';


const Feed = () => {
  return (
      <main className="feed-page">
          <div className="feed">
              <div className="posts">
                  <div className="post">
                      <div className="user">
                        <img src="https://plus.unsplash.com/premium_photo-1682097490590-46df4feaed92?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="profile image" />
                        <p>Username</p>
                      </div>
                    <img src="https://plus.unsplash.com/premium_photo-1741715268353-53e80eea3be2?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="post" />
                    <div className="bottom">
                      <p className="caption">caption caption</p>
                    </div>
                  </div>
              </div>
          </div>
    </main>
  )
}

export default Feed
