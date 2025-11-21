import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import BlogList from './components/BlogList'
import BlogPost from './components/BlogPost'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <Link to="/" className="nav-brand">
            <span className="brand-icon">📝</span>
            <span className="brand-text">블로그</span>
          </Link>
          <div className="nav-subtitle">JSONPlaceholder API 데모</div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<BlogList />} />
            <Route path="/post/:id" element={<BlogPost />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>Powered by <a href="https://jsonplaceholder.typicode.com" target="_blank" rel="noopener noreferrer">JSONPlaceholder</a></p>
        </footer>
      </div>
    </Router>
  )
}

export default App
