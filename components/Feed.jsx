'use client'

import  {useState, useEffect} from 'react';
import PromptCard from './PromptCard';

const PromptCardList = ({ data, handleTagClick, searchText }) => {
  const filteredPrompts = data.filter((post) =>
    post.prompt.toLowerCase().includes(searchText.toLowerCase()) ||
    post.tag.toLowerCase().includes(searchText.toLowerCase()) ||
    post.creator.username.toLowerCase().includes(searchText.toLowerCase())
  );
  return (
    <div className='mt-16 prompt_layout'>
      {filteredPrompts.map((post) => (
        <PromptCard
          key={post._id}
          post={post}
          handleTagClick={handleTagClick}
        />
      ))}
    </div>
  );
};

const Feed = () => {
  const [searchText, setSearchText] = useState('');
  const [posts, setPosts] = useState([]);

  const handleSearchChange = (e) => {

    setSearchText(e.target.value);
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/prompt');
        const data = await response.json();
        console.log('Fetched posts:', data);
        setPosts(data);
      } catch (error) {
        console.log('Error fetching posts:', error);
      }
    };

    fetchPosts();
  }, [searchText]);

  return (
    <section className='feed'>
      <form className='relative w-full flex-center'>
        <input
          type='text'
          placeholder='Search for hints...'
          required
          className='search_input peer'
          value={searchText}
          onChange={handleSearchChange}
        />
      </form>
      
    <PromptCardList
      data={posts}
      searchText={searchText}
    />

    </section>
  )
}

export default Feed
