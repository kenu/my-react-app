import { useState, useEffect } from 'react';
import { getComments } from '../api';
import './BlogComments.css';

function BlogComments({ postId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        setLoading(true);
        const data = await getComments(postId);
        setComments(data);
      } catch (err) {
        setError('댓글을 불러오는데 실패했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [postId]);

  if (loading) {
    return (
      <div className="comments-section">
        <h2 className="comments-title">💬 댓글</h2>
        <div className="loading-comments">
          <div className="spinner-small"></div>
          <p>댓글을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="comments-section">
        <h2 className="comments-title">💬 댓글</h2>
        <div className="error-comments">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="comments-section">
      <h2 className="comments-title">💬 댓글 ({comments.length})</h2>

      <div className="comments-list">
        {comments.map(comment => (
          <div key={comment.id} className="comment-card">
            <div className="comment-header">
              <div className="commenter-avatar">
                {comment.name.charAt(0).toUpperCase()}
              </div>
              <div className="commenter-info">
                <h4 className="commenter-name">{comment.name}</h4>
                <p className="commenter-email">{comment.email}</p>
              </div>
            </div>
            <p className="comment-body">{comment.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogComments;
