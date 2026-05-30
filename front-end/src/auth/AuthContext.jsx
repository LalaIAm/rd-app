import { useState } from 'react'
import { authContext } from './context'

const AuthContext = ({ children }) => {
    const auth = useAuthState()
    return (
        <authContext.Provider value={auth} displayName='Auth'>{children}</authContext.Provider>
    )
}

const useAuthState = () => {
    const [user, setUser] = useState(null)
    const [isLoading] = useState(false)

    const signIn = (user) => {
        setUser(user)
    }

    const signOut = () => {
        setUser(null)
    }

    return {
        user,
        signIn,
        signOut,
        isLoading
    }

}

export default AuthContext