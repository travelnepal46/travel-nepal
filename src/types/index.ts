export interface Blog {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
}

// Type aliases for compatibility across different files
export type BlogPost = Blog;
export type BlogType = Blog;
