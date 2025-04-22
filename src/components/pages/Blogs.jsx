import { useLoaderData } from "react-router";
import Blog from "./Blog";

const Blogs = () => {
  const blogs = useLoaderData();
  // console.log(blogs);
  return (
    <div className="container mx-auto  mt-10 rounded-xl">
      <div className="text-center space-y-2 py-8">
        <h2 className="text-4xl font-bold">Blogs</h2>
        <p className="opacity-60 font-semibold">
          Let's explore some basic concept that will make you a good developer.
        </p>
      </div>
      <div>
        {blogs.map((blog) => (
          <Blog blog={blog}></Blog>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
