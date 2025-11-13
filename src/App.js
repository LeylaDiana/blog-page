import './index.css';
import Blog from'./Blog';

function App(){

  const post = [
    { id: 1, title: "My First Blog Post", body: "This is the content of my first post." },
    { id: 2, title: "Learning React", body: "React makes building UI components fun." },
    { id: 3, title: "Tailwind CSS is Awesome", body: "Tailwind helps you style quickly with utilities." },
    { id: 4, title: "My Fourth Post", body: "This is another example blog post." }
  ];

  return (
    <div className='min-h-screen bg-gray-100 p-10'>
    <h1 className="text-5xl font-bold text-center text-pink-500 mb-10">
        My Blog
     </h1>
     {/* Step 5: Render Blog component and pass posts */}
     <Blog posts={post} />
     </div>
  );
}

export default App;