"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Spinner from "./Spinner";
import { convertIsoDateToNormal } from "@/lib/utils";
import { useSession } from "next-auth/react";

const Comment = ({ comment, isCommentLoading, date, nestedComments = [], onReply }) => {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const { status } = useSession();

  // Handle the reply submission
  const handleReply = useCallback(() => {
    if (replyContent.trim()) {
      onReply(replyContent, comment.id);
      setReplyContent("");
      setShowReplyBox(false);
    }
  }, [replyContent, onReply, comment.id]);

  // Conditionally render the "Reply" button based on session status
  const isAuthenticated = status !== "unauthenticated";

  return (
    <div className="border dark:border-blue-900 p-4 dark:bg-custom-gray-800 dark:text-blue-50 rounded-md mb-4 bg-white">
      <div className="flex items-start gap-4">
        <Image
          src={comment?.user?.avatar || "/images/unisex-avatar.webp"}
          alt="User Avatar"
          width={40}
          height={40}
          unoptimized={true}
          className="rounded-full"
        />
        <div>
          <p className="font-bold">{comment?.user?.name}</p>
          <p className="text-md text-gray-600 dark:text-blue-100">{comment.content}</p>
          <p className="text-sm text-gray-500 dark:text-blue-200">{convertIsoDateToNormal(date)}</p>
        </div>
      </div>

      {/* Render reply button only if the user is authenticated */}
      {isAuthenticated && (
        <div className="mt-2">
          <button
            className="text-blue-500 text-sm"
            onClick={() => setShowReplyBox((prev) => !prev)}
          >
            Reply
          </button>
        </div>
      )}

      {/* Render reply box if shown */}
      {showReplyBox && (
        <div className="mt-2">
          <textarea
            className="w-full p-2 border rounded-md"
            placeholder="Write your reply..."
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
          />
          <button
            className="bg-blue-500 text-white px-4 py-1 mt-2 rounded-md"
            onClick={handleReply}
            disabled={isCommentLoading || !replyContent.trim()}
          >
            {isCommentLoading ? <Spinner /> : "Submit Reply"}
          </button>
        </div>
      )}

      {/* Render nested comments recursively */}
      {nestedComments.length > 0 && (
        <div className="mt-4 pl-6">
          {nestedComments.map((nested) => (
            <Comment
              key={nested.id}
              comment={nested}
              date={date}
              nestedComments={nested.nestedComments || []}
              onReply={onReply}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Comment;
