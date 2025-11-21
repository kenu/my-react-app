import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPost, getUser } from '../api';
import BlogComments from './BlogComments';
import './BlogPost.css';

function BlogPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const postData = await getPost(id);
        setPost(postData);

        const userData = await getUser(postData.userId);
        setUser(userData);
      } catch (err) {
        setError('게시글을 불러오는데 실패했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="blog-post">
        <div className="loading">
          <div className="spinner"></div>
          <p>게시글을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="blog-post">
        <div className="error">
          <h2>⚠️ 오류</h2>
          <p>{error || '게시글을 찾을 수 없습니다.'}</p>
          <button onClick={() => navigate('/')} className="back-button">
            목록으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post">
      <button onClick={() => navigate('/')} className="back-button">
        ← 목록으로
      </button>

      <article className="post-content">
        <header className="post-header">
          <h1 className="post-title">{post.title}</h1>

          {user && (
            <div className="author-info">
              <div className="author-avatar-large">
                {user.name.charAt(0)}
              </div>
              <div className="author-details">
                <h3 className="author-name">{user.name}</h3>
                <p className="author-email">{user.email}</p>
                <p className="author-company">{user.company.name}</p>
              </div>
            </div>
          )}
        </header>

        <div className="post-body">
          <p>{post.body}</p>
        </div>
      </article>

      <BlogComments postId={post.id} />
    </div>
  );
}

export default BlogPost;
