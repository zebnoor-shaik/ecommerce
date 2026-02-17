import React, { useEffect, useState } from 'react'
import axios from "axios";
import { Link } from 'react-router-dom';

const Comp = () => {

    const [post, setPost] = useState([]);


    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/posts")
            .then(res => setPost(res));

    }, []);


    useEffect(()=>{
        console.log(post);
    },[post]);
    

    

    return (
        <>
        <Link to="/">Home Page</Link>
            <ul>
                {
                    post?.data?.map(u => (
                        <li>{u.title}</li>
                    ))

                }
            </ul>

        </>
    )
}

export default Comp