import {NavLink, Outlet, useNavigate} from 'react-router-dom'
import useAuth from '../../auth/useAuth'


const AppShell = () => {
    const {user, signOut} = useAuth() 
    const navigate = useNavigate()
    const primaryLinks = [
      { to: '/', label: 'Home' },
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/profile', label: 'Profile' },
      { to: '/settings', label: 'Settings' },
    ]
    const authLinks = [
      { to: '/sign-in', label: 'Sign In' },
      { to: '/sign-up', label: 'Sign Up' },
      { to: '/forgot-password', label: 'Forgot Password' },
    ]

    async function handleSignOut() {
        if(signOut) {
            await signOut()
        }

        navigate('/sign-in', {replace: true})
    }
  return (
    <>
      <a className='skip-link' href='#main-content'>Skip to main content</a>
      <div className='app-shell'>
        <header className='app-shell__header'>
          <h2 className='app-shell__title'>Route Playground</h2>
          <nav className='app-shell__nav' aria-label='Primary'>
            <ul className='app-shell__nav-list'>
              {primaryLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `app-shell__nav-link${isActive ? ' app-shell__nav-link--active' : ''}`
                    }
                    end={link.to === '/'}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav className='app-shell__auth-nav' aria-label='Account'>
            <ul className='app-shell__nav-list app-shell__nav-list--stacked'>
              {authLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `app-shell__nav-link${isActive ? ' app-shell__nav-link--active' : ''}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {user ? (
            <button className='app-shell__sign-out' type='button' onClick={handleSignOut}>
              Sign out
            </button>
          ) : null}
        </header>

        <main id='main-content' tabIndex='-1'>
          <Outlet />
        </main>
      </div>
    </>
  )
}

export default AppShell