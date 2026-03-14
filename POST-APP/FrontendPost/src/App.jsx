import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import CreatePost from './pages/createPost';
import Feed from './pages/feed';

const router = createBrowserRouter([
  {
    path: "/create-post",
    element: <CreatePost/>
  },
  {
    path: "/feed",
    element: <Feed/>
  },
])

const App = () => {
  return (
    <RouterProvider router={router}>
      hii
    </RouterProvider>
  )
}

export default App
