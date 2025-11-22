'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import Form from '@components/Form';

const EditPrompt = () => {
    const [submitting, setSubmitting] = useState(false);
    const [post, setPost] = useState({ prompt: '', tag: '' });
    
    const searchParams = useSearchParams();
    const promptId = searchParams.get('id');
    const router = useRouter();
    
    useEffect(() => {
        const getPromptDetails = async () => {
            const resp = await fetch(`/api/prompt/${promptId}`)
            const data = await resp.json();

            setPost({
                prompt: data.prompt,
                tag: data.tag
            });
        }

        if(promptId) getPromptDetails();
    }, [promptId])

    const updatePrompt = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const response = await fetch(`/api/prompt/${promptId}`, {
                method: 'PATCH',
                body: JSON.stringify({
                    prompt: post.prompt,
                    tag: post.tag,
                }),
            });
            if (response.ok) {
                router.push('/');
            }
        } catch (error) {
            console.log('Error updating prompt:', error);
        } finally {
            setSubmitting(false);
        }
    };
  
    return (
    <Form
        type="Edit"
        post={post}
        setPost={setPost}
        submitting={submitting}
        handleSubmit={updatePrompt}
    />
  )
}

export default EditPrompt
