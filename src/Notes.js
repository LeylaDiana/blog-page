/* 5th Assignment*/
/* Create a blog post rendering page in React*/

/* Step 1 Create a React Project
- You start with a React application
- This gives u the basic structure: App.js, index.js,index.css
- React is necessary because you will render components dynamically instead of hardcoding HTML
why : You need React to break your page into reusable components (Blog, Post) - this is a good coding practice*/

/*Step 2 : Create blog posts as a list of objects

const posts = [
{ id: 1,title: "My First Blog Post", body: "This is my first post content."},
  id: 2,title: "Learning React", body: "React makes building UI components fun."},
];
*/

/*EACH POST is an object with id , title , body
ALL POSTS are stored in an array called posts.
You keep this in App.js for simplicity.
WHY? Arrays of objects are easy to map over in React. You can dynamciallly rencer posts without repeating code.*/

/*Step 3: Create Blog Component
const Blog = ({ posts }) => {
  return (
    <div>
      {posts.map(post => (
        <Post key={post.id} title={post.title} body={post.body} />
      ))}
    </div>
  );
};

- Blog is a COMPONENT that RECEIEVES posts as a prop.
- It maps through each post and renders a Post component
- Using key={post.id} ensures React can track items properly (no warnings)
Why: You dont want to manually write HTML for each post. Using a Blog component makes your code resuable and clean.
*/

/* Create a Post Component
const Post = ({ title, body }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
      <h2 className="text-2xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-700">{body}</p>
    </div>
  );
};

Each post gets title and body as props
- we use Tailwind CSS classes for styling:
p-6 -> padding
bg-white- background color
rounded-lg - rounded corners
shadow-md - box shadow
hover:shadow-xl - bigger shadow on hover
transition- shadow - smooth shadow transition

WHY? Separating post makes your code modular. You could later add author,date, image,etc. without changing Blog or App
*/

/*Step 5 : Render Blog in App.js
<Blog posts={posts} />
- Pass the array of posts to the Blog component
- App.js is now the entry.point, Blog handles the list. Posts handles indivual posts
WHY? This demonstrates React's component hierachy and props system.*/

/*Step 6: Tailwind CSS
- Tailwind gives you predefined classes to style your posts quickly.
- We added it to index.css with:
@tailwind base;
@tailwind components;
@tailwind utilities;
-This ensures all Tailwind styles are available in your app.

Why: Tailwind is easier than writing custom CSS — it’s required in your assignment.*/


