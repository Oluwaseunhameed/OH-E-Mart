"use client";

import { useState } from "react";
import { FiSend } from "react-icons/fi";
import CustomButton from "../CustomButton";
import Comment from "./Comment2";
import { useSession } from "next-auth/react";

const initialComments = [
  {
    id: 1,
    name: "Jane Doe",
    avatar: "/images/women-avatar.webp",
    comment: "This is a great post! Thanks for sharing.",
    date: "July 1, 2024",
    replies: [
      {
        id: 2,
        name: "John Smith",
        avatar: "/images/men-avatar.png",
        comment: "I completely agree with you, Jane!",
        date: "July 2, 2024",
        replies: [],
      },
    ],
  },
];

export default function LeaveComment() {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState("");

  const { data:session } = useSession()

  // if (!session) {
  //   redirect(`/login`)
  // }

  const addComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        name: session?.user?.name,
        avatar: session?.user.image || "/images/unisex-avatar.webp",
        comment: newComment,
        date: new Date().toLocaleDateString(),
        replies: [],
      };
      setComments([comment, ...comments]);
      setNewComment("");
    }
  };

  const addReply = (parentId, replyText) => {
    const updatedComments = comments.map((comment) => {
      if (comment.id === parentId) {
        return {
          ...comment,
          replies: [
            ...comment.replies,
            {
              id: Date.now(),
              name: "You",
              avatar: "/images/men-avatar2.png",
              comment: replyText,
              date: new Date().toLocaleDateString(),
              replies: [],
            },
          ],
        };
      } else if (comment.replies.length > 0) {
        return {
          ...comment,
          replies: comment.replies.map((reply) =>
            reply.id === parentId
              ? {
                  ...reply,
                  replies: [
                    ...reply.replies,
                    {
                      id: Date.now(),
                      name: "You",
                      avatar: "/images/men-avatar2.png",
                      comment: replyText,
                      date: new Date().toLocaleDateString(),
                      replies: [],
                    },
                  ],
                }
              : reply
          ),
        };
      }
      return comment;
    });
    setComments(updatedComments);
  };

  return (
    <div className="p-6 bg-white dark:bg-custom-gray-600 rounded-lg shadow-lg">
      {session && <><h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-blue-100">
        Leave a Comment
      </h2>
      {/* Add Comment Form */}
      <div className="mb-6">
        <textarea
          className="md:w-1/2 p-3 text-gray-700 font-semibold rounded-lg border dark:text-blue-100 border-gray-300 dark:border-none dark:bg-custom-gray-800 dark:text-blue-100 focus:outline-none focus:ring focus:ring-blue-300"
          rows="3"
          placeholder="Write your comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <div className="flex justify-start my-8">
          <CustomButton
              type="submit"
              variant="primary"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-600"
              onClick={addComment}
            >
              <FiSend />
              <span>Post Comment</span>
          </CustomButton>
        </div>
      </div></>}

      {/* Comments Section */}
      <div>
        {comments.map((comment) => (
          <Comment key={comment.id} commentData={comment} onReply={addReply} />
        ))}
      </div>
    </div>
  );
}
