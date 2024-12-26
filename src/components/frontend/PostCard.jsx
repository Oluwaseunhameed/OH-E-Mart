"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { FiCalendar, FiMessageCircle, FiThumbsUp, FiThumbsDown } from "react-icons/fi";
import { useSession } from "next-auth/react";

export default function PostCard({
  title,
  commentsLength,
  date,
  categoryName,
  image,
  description,
  blogId,
  userId,
}) {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [userReaction, setUserReaction] = useState(null);
  const { status } = useSession();

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  // Fetch initial like/dislike counts and user reaction
  useEffect(() => {
    async function fetchReactions() {
      try {
        const response = await fetch(`${baseUrl}/api/like-dislike/${blogId}`);
        if (!response.ok) {
          throw new Error(`Failed to fetch reactions: ${response.status}`);
        }
        const { likes, dislikes, userReaction } = await response.json();
        setLikes(likes);
        setDislikes(dislikes);
        setUserReaction(userReaction);
      } catch (error) {
        console.error("Error fetching reactions:", error.message);
      }
    }

    fetchReactions();
  }, [baseUrl, blogId]);

  const handleReaction = useCallback(
    async (isLike) => {
      try {
        const isUndo = (isLike && userReaction === "like") || (!isLike && userReaction === "dislike");

        // Optimistic UI update
        if (isUndo) {
          if (isLike) setLikes((prev) => prev - 1);
          else setDislikes((prev) => prev - 1);
          setUserReaction(null);
        } else {
          if (isLike) {
            if (userReaction === "dislike") setDislikes((prev) => prev - 1);
            setLikes((prev) => prev + 1);
          } else {
            if (userReaction === "like") setLikes((prev) => prev - 1);
            setDislikes((prev) => prev + 1);
          }
          setUserReaction(isLike ? "like" : "dislike");
        }

        // Backend update
        const response = await fetch(`${baseUrl}/api/like-dislike`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId,
            blogId,
            isLike: isUndo ? null : isLike,
          }),
        });

        if (!response.ok) throw new Error("Failed to update reaction");

        const { likes: updatedLikes, dislikes: updatedDislikes } = await response.json();
        setLikes(updatedLikes);
        setDislikes(updatedDislikes);
      } catch (error) {
        console.error("Error updating reaction:", error.message);
      }
    },
    [baseUrl, blogId, userId, userReaction]
  );

  return (
    <div className="shadow-lg overflow-hidden border dark:border-none dark:bg-custom-gray-600 p-4">
      <div className="relative w-full h-64 lg:h-96 rounded-3xl">
        <Image
          src={image}
          alt={title}
          fill
          priority
          className="object-contain"
          unoptimized
        />
      </div>
      <div className="p-6 bg-white dark:bg-custom-gray-600">
        <span className="text-blue-500 text-sm font-semibold uppercase">
          {categoryName.toUpperCase()}
        </span>
        <h2 className="mt-2 text-2xl font-bold text-gray-800 dark:text-white">{title}</h2>
        <div
          className="mt-4 text-lg text-gray-600 dark:text-blue-100 mb-8"
          dangerouslySetInnerHTML={{ __html: description }}
        />
        <div className="flex items-center justify-between mt-6 py-4 text-gray-700 dark:text-blue-200 text-sm border-t">
          <span className="flex items-center space-x-2 cursor-pointer hover:text-blue-400">
            <FiCalendar />
            <span>{date}</span>
          </span>
          <span className="flex items-center space-x-2 cursor-pointer hover:text-blue-400">
            <FiMessageCircle />
            <span>{commentsLength} Comments</span>
          </span>

          {/* Conditionally render reaction buttons for authenticated users */}
          {status !== "unauthenticated" && (
            <div className="flex items-center justify-between mt-2 space-x-4">
              <button
                onClick={() => handleReaction(true)}
                className={`flex items-center space-x-2 ${
                  userReaction === "like"
                    ? "text-blue-600"
                    : "text-gray-600 dark:text-blue-100 hover:text-green-500"
                }`}
              >
                <FiThumbsUp />
                <span>{likes}</span>
              </button>
              <button
                onClick={() => handleReaction(false)}
                className={`flex items-center space-x-2 ${
                  userReaction === "dislike"
                    ? "text-red-600"
                    : "text-gray-600 dark:text-blue-100 hover:text-red-500"
                }`}
              >
                <FiThumbsDown />
                <span>{dislikes}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
