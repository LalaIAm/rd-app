import { Navigate, useLocation } from 'react-router-dom'
import useAuth from '../auth/useAuth'
import RouteState from '../components/RouteState'

const RequireAuth = ({ children }) => {
    const { user, isLoading } = useAuth()
    const location = useLocation()

    if (isLoading) {
        return <RouteState pageTitle='Checking access' state='loading' message='Verifying your sign-in status.' />
    }

    if (!user) {
        return (
            <Navigate to='/sign-in' state={{ from: location }} replace />
        )
    }
    return children
}

export default RequireAuth