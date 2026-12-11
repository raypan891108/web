import { Link, useLocation } from 'react-router-dom'
import { profile } from './data/profile'
import Icon from './components/Icon'

const NAV = [
  { to: '/', icon: 'home', label: 'Home' },
  { to: '/experience', icon: 'briefcase', label: 'Experience' },
  { to: '/education', icon: 'graduation', label: 'Education' },
  { to: '/projects', icon: 'code', label: 'Projects' },
  { to: '/skills', icon: 'layers', label: 'Skills' },
  { to: '/awards', icon: 'award', label: 'Awards' },
  { to: '/contact', icon: 'mail', label: 'Contact' },
]

function Sidebar({ isOpen, onClose }) {
  const location = useLocation()

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <div className="avatar">{profile.initials}</div>
        <h2>{profile.name}</h2>
        <p className="subtitle">{profile.title}</p>
      </div>

      <nav className="sidebar-nav">
        {NAV.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`nav-item ${location.pathname === item.to ? 'active' : ''}`}
            onClick={onClose}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
