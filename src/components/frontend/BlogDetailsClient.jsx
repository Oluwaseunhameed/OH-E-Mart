"use client";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FiSearch } from "react-icons/fi";
import BlogCard from "@/components/frontend/BlogCard";
import CommentList from "@/components/frontend/CommentList";
import PostCard from "@/components/frontend/PostCard";
import RecentPost from "@/components/frontend/RecentPost";
import Spinner from "@/components/frontend/Spinner";
import { useSession } from "next-auth/react";
import { convertIsoDateToNormal, formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

export default function BlogDetailsClient({ blogDetails = {} }) {
  const { register, handleSubmit } = useForm();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [blogs, setBlogs] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isBlogsLoading, setIsBlogsLoading] = useState(false);
  const [isCommentLoading, setIsCommentLoading] = useState(false);
  const { data: session, status } = useSession();

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  // Memoized fetch functions using useCallback
  const fetchComments = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`${baseUrl}/api/comments?blogId=${blogDetails?.id}`);
      if (!res.ok) throw new Error(`Error fetching comments: ${res.status}`);
      const data = await res.json();
      setComments(data?.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch comments.");
    } finally {
      setLoading(false);
    }
  }, [baseUrl, blogDetails?.id]);

  const fetchRecentPosts = useCallback(async () => {
    try {
      const res = await fetch(`${baseUrl}/api/blogs?recent=true`);
      if (!res.ok) throw new Error(`Error fetching recent posts: ${res.status}`);
      const data = await res.json();
      setRecentPosts(data?.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch recent posts.");
    }
  }, [baseUrl]);

  const fetchBlogs = async (searchQuery) => {
    try {
      setIsBlogsLoading(true);
      const res = await fetch(`${baseUrl}/api/blogs?search=${searchQuery}`);
      if (!res.ok) throw new Error(`Error fetching blogs: ${res.status}`);
      const data = await res.json();
      setBlogs(data?.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch blogs.");
    } finally {
      setIsBlogsLoading(false);
    }
  };

  const addComment = async (content, parentId = null) => {
    if (!blogDetails?.id || !session?.user?.id || !content.trim()) {
      toast.error("Please provide valid inputs.");
      return;
    }
    setIsCommentLoading(true);

    try {
      const res = await fetch(`${baseUrl}/api/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          blogId: blogDetails.id,
          userId: session.user.id,
          content: content.trim(),
          parentId,
        }),
      });

      if (!res.ok) throw new Error(`Failed to add comment: ${res.status}`);
      toast.success("Comment added successfully!");
      setNewComment("");
      await fetchComments();
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Failed to add comment.");
    } finally {
      setIsCommentLoading(false);
    }
  };

  const onSubmit = ({ search }) => {
    if (search.trim()) fetchBlogs(search.trim());
  };

  useEffect(() => {
    if (!comments.length) fetchComments();
    fetchRecentPosts();
  }, [blogDetails?.id, comments.length, fetchComments, fetchRecentPosts]);

  return (
    <div className="dosis flex flex-col lg:flex-row lg:space-x-6 px-4 pt-20 text-md dark:bg-custom-gray-800">
      {/* Main Content */}
      <div className="flex-1 space-y-6">
        {blogs.length > 0 ? (
          isBlogsLoading ? <Spinner size="24" /> : (
            <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-6">
              {blogs.map((blog) => (
                <BlogCard key={blog.id} {...blog} />
              ))}
            </div>
          )
        ) : (
          <PostCard
            blogId={blogDetails?.id}
            userId={session?.user?.id}
            title={blogDetails?.title}
            commentsLength={comments.length}
            date={convertIsoDateToNormal(blogDetails?.createdAt)}
            image={blogDetails?.imageUrl}
            categoryName={blogDetails?.category?.title}
            description={blogDetails?.editorContent}
          />
        )}
        <div className="p-6 dark:bg-custom-gray-600 rounded">
          {status !== "unauthenticated" && (
            <>
              <h1 className="text-2xl font-bold mb-6 dark:text-blue-50">Leave Comment</h1>
              <textarea
                className="w-full p-2 border dark:border-blue-950 rounded-md mb-4 dark:bg-custom-gray-800 dark:text-blue-50"
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <button
                disabled={isCommentLoading}
                className="bg-blue-900 dark:bg-blue-600 text-white px-4 py-2 rounded-md"
                onClick={() => addComment(newComment)}
              >
                {isCommentLoading ? <Spinner size="8" /> : "Submit Comment"}
              </button>
            </>
          )}
          <div className="mt-8">
            <CommentList comments={comments} isCommentLoading={isCommentLoading} onReply={addComment} />
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-full lg:w-1/3 dark:bg-custom-gray-600 p-4 rounded-lg border mt-4 md:mt-0 dark:border-none">
        <form
          className="mb-6 flex items-center bg-gray-100 dark:bg-custom-gray-800 rounded-lg px-4 py-2"
          onSubmit={handleSubmit(onSubmit)}
        >
          <input
            {...register("search")}
            type="text"
            placeholder="Search here..."
            className="w-full bg-transparent border-none dark:text-blue-100 focus:outline-none text-gray-600"
          />
          <button type="submit">
            <FiSearch className="text-blue-500" size={20} />
          </button>
        </form>
        <div className="bg-white rounded-lg shadow-lg p-4 dark:bg-custom-gray-800 border dark:border-none">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Recent Posts</h3>
          {recentPosts.length > 0 ? (
            recentPosts.map((post) => (
              <RecentPost
                key={post.id}
                title={post.title}
                date={formatDate(new Date(post.createdAt))}
                image={post.imageUrl}
                slug={post.slug}
              />
            ))
          ) : (
            <p className="text-gray-500 dark:text-gray-400">No recent posts available.</p>
          )}
        </div>
      </div>
    </div>
  );
}
