import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts, getUser } from '../api';
import './BlogList.css';

function BlogList() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const postsData = await getPosts();
        setPosts(postsData);

        // Fetch unique users
        const userIds = [...new Set(postsData.map(post => post.userId))];
        const usersData = await Promise.all(
          userIds.map(id => getUser(id))
        );
        const usersMap = {};
        usersData.forEach(user => {
          usersMap[user.id] = user;
        });
        setUsers(usersMap);
      } catch (err) {
        setError('게시글을 불러오는데 실패했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="blog-list">
        <div className="loading">
          <div className="spinner"></div>
          <p>게시글을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="blog-list">
        <div className="error">
          <h2>⚠️ 오류</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-list">
      <div className="blog-header">
        <h1>📝 블로그</h1>
        <p className="subtitle">최신 게시글을 확인하세요</p>
      </div>

      <div className="posts-grid">
        {posts.map(post => (
          <Link to={`/post/${post.id}`} key={post.id} className="post-card">
            <div className="post-card-content">
              <h2 className="post-title">{post.title}</h2>
              <p className="post-body">
                {post.body.substring(0, 120)}...
              </p>
              <div className="post-meta">
                <div className="author">
                  <div className="author-avatar">
                    {users[post.userId]?.name.charAt(0) || '?'}
                  </div>
                  <span className="author-name">
                    {users[post.userId]?.name || '알 수 없음'}
                  </span>
                </div>
                <span className="read-more">자세히 보기 →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default BlogList;
