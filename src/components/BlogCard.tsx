import type { BlogType } from "../types/Blog";

interface Props {
  blog: BlogType;
}

const BlogCard = ({ blog }: Props) => {
  return (
    <div className="bg-white shadow rounded overflow-hidden">
      <img src={blog.image} alt={blog.title} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h2 className="font-bold text-xl">{blog.title}</h2>
        <p className="text-sm mt-2">{blog.description}</p>
      </div>
    </div>
  );
};

export default BlogCard;
