import Post from './Post';

const Blog = ({ posts }) => {
  return (
    <div className="space-y-6">
      {posts.map((post) => (
      // Step 4: Use Post component for each post
      <Post key={post.id} title = {post.title} body = {post.body} />
      ))}
    </div>
  );
};

export default Blog;

