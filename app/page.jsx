import Feed from '@components/Feed'

const Home = () => {
  return (
    <section className='w-full flex-center flex-col'>
        <h1 className='head_text text-center'>
            Discover & Share
            <br className='max-md:hidden' />
            <span className='orange_gradient text-center'>
                AI-Powered Hints
            </span>
        </h1>
        <p className='desc text-center'>
            Your ultimate AI assistant for quick tips and tricks.
        </p>

        <Feed />
    </section>
  )
}

export default Home
