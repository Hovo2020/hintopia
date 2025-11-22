'use client';

import React from 'react'
import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';

const Profile = dynamic(() => import('@components/Profile'), { ssr: false });

const MyProfile = () => {
    const { data: session } = useSession();

    const [posts, setPosts] = useState([])
    const router = useRouter();

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch(`/api/users/${session?.user?.id}/posts`);
                const data = await response.json();
                console.log('Fetched profile posts:', data);
                setPosts(data);
            } catch (error) {
                console.log('Error fetching posts:', error);
            }
        };
    
        console.log('session', session)
        if(session?.user?.id) fetchPosts();
    }, [session?.user?.id]);

    const handleDelete = async (post) => {
        try {
            const hasConfirmed = confirm("Are you sure you want to delete ?")
            
            if(hasConfirmed) {
                console.log(post._id.toString());
                await fetch(`/api/prompt/${post._id.toString()}`, {
                    method: 'DELETE'
                });
    
                const filteredPosts = posts.filter((p) => p._id !== post._id);
    
                setPosts(filteredPosts);
            }
        } catch (error) {
            console.log(error);            
        }
    }

    const handleEdit = (post) => {
        router.push(`/update-prompt?id=${post._id}`)
    }

  return (
    <Profile
        name="My"
        desc="Welcome your profile"   
        data={posts}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
    />
  )
}

export default MyProfile
