import { render, screen } from '@testing-library/react'

import { router } from '../routes/router'
import Home from '../pages/Home'
import SignUp from '../pages/SignUp'
import Dashboard from '../pages/Dashboard'
import Settings from '../pages/Settings'
import RouteState from '../components/RouteState'

describe('route and placeholder smoke checks', () => {
  it('contains expected route destinations', () => {
    const root = router.routes[0]
    const childPaths = root.children.map((child) => child.path ?? 'index')

    expect(childPaths).toEqual(
      expect.arrayContaining([
        'index',
        'sign-in',
        'sign-up',
        'forgot-password',
        'dashboard',
        'settings',
        'profile',
        '*',
      ]),
    )
  })

  it('renders home placeholder content', () => {
    render(<Home />)
    expect(screen.getByRole('heading', { name: /home/i })).toBeInTheDocument()
  })

  it('renders empty and error placeholders for sign-up/settings', () => {
    render(<SignUp />)
    expect(screen.getByText(/no registration form is connected yet/i)).toBeInTheDocument()

    render(<Settings />)
    expect(screen.getByText(/settings could not be loaded/i)).toBeInTheDocument()
  })

  it('renders loading status for pending data states', () => {
    render(<Dashboard />)
    expect(screen.getByRole('status')).toHaveTextContent(/dashboard widgets are still loading/i)
  })

  it('renders accessible fallback-style state controls', () => {
    render(
      <RouteState
        pageTitle='Page not found'
        state='error'
        message='The destination does not exist or is no longer available.'
        action={() => {}}
        actionLabel='Go to home'
      />,
    )

    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /go to home/i })).toBeInTheDocument()
  })
})
