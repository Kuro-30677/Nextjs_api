"use client";
import React, { useEffect, useState } from 'react';

interface Comment {
  id: number;
  text: string;
}

const postIds = [1, 8, 10, 79];

export default function CommentsPage() {
  const [comments, setComments] = useState<Record<string, Comment[]>>({});

  useEffect(() => {
    async function fetchComments() {
      const results: Record<string, Comment[]> = {};
      for (const postId of postIds) {
        const res = await fetch(`/api/posts/${postId}/comments`);
        results[postId] = await res.json();
      }
      setComments(results);
    }
    fetchComments();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>Post Comments</h1>
      {postIds.map((postId) => (
        <div key={postId} style={{ marginBottom: 24 }}>
          <h2>Post ID: {postId}</h2>
          <ul>
            {comments[postId]?.length ? (
              comments[postId].map((c) => <li key={c.id}>{c.text}</li>)
            ) : (
              <li>No comments</li>
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}