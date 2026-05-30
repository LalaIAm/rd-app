import { useNavigate } from 'react-router-dom'
import RouteState from '../../components/RouteState'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <RouteState
      pageTitle='Page not found'
      state='error'
      message='The destination does not exist or is no longer available.'
      action={() => navigate('/')}
      actionLabel='Go to home'
    />
  )
}

export default NotFound