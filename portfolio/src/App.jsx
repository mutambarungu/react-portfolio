import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import { useProfile } from './useProfile'
import defaultAvatar from './assets/WhatsApp Image 2026-01-08 at 6.34.15 PM.jpeg'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function App() {
  const { profile } = useProfile()

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="brand-wrap">
          <img src={profile.avatar || defaultAvatar} alt={profile.name} className="brand-avatar" />
          <p className="brand">{profile.name}</p>
        </div>

        <nav>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} {profile.name}. Built with React</p>
        <p>{profile.role}</p>
      </footer>
    </div>
  )
}
