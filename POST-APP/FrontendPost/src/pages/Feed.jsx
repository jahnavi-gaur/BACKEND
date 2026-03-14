import React,  { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const Feed = () => {
    const [posts, setPosts] = useState([{
        _id:"1",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wMjA3fD88MHxwaG90by1wYWDlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        caption: "Beautiful Scenery"
    }])

    useEffect(()=>{
        axios.get('http://localhost:3000/posts')
        .then(res=>{
            setPosts(res.data.posts)
        })
    },[])

  return (
    <section className='feed-section'>
      {
        posts.length > 0 ? (
            posts.map((post)=>(
                <div key={post._id} className='post-card'>
                    <img src={post.image} alt={post.caption} />
                    <p>{post.caption}</p>
                </div>
            ))
        ) : (
            <h1>No posts available</h1>
        )
      }
    </section>
  )
}

export default Feed
