import React, { useState } from "react";
import API from "../../api/api";

const Comment = ({ comment, onDelete }) => {
  const [deleting,setDeleting] = useState(false);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await API.delete(`/comment/${comment._id}`);
      onDelete(comment._id)
      setDeleting(false);
    } catch (error) {
      if (error.response?.status === 401) {
        alert("Session expired. Please log in again.");
      }
      console.error('failed to delete comment:',error);
      alert('Failed to delete comment');
      setDeleting(false);
    }
  }
  return (
    <div style={{ borderBottom: "1px solid #ccc", padding: "8px 0" }}>
      <p>{comment.text}</p>
      <small>By: {comment.user.username || 'Anonymous'}</small>
      <div>
        {/* You can add edit button here later */}
        <button onClick={handleDelete} disabled={deleting}>Delete</button>
      </div>
    </div>
  );
};

export default Comment;
