import React, { useEffect } from 'react'
import './App.css';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from './features/posts/postSlice';

const App = () => {
  const dispatch = useDispatch();

  const {items, loading, error} = useSelector((state)=>state.posts);


  useEffect(()=>{
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <div>
      { 
      items.map((item)=>(
        <div className=' mt-4'>
      <h1 className=' text-5xl text-sky-500'>{item.title}</h1>
      <p className=' text-center align-middle font-bold'>{item.body}</p>
      </div>
      ))
      
}
    </div>
  )
}

export default App