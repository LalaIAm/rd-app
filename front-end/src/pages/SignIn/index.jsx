import { useNavigate } from 'react-router-dom'
import useAuth from '../../auth/useAuth'
import RouteState from '../../components/RouteState'

const SignIn = () => {
  const navigate = useNavigate()
  const { signIn } = useAuth()

  function handleMockSignIn() {
    signIn({ name: 'Demo User' })
    navigate('/dashboard', { replace: true })
  }

  return (
   <div className='body text-charcoal font-sans antialiased overflow-x-hidden selection:bg-terracotta selection:text-white'>
    <main className='min-h-[100dvh] w-full flex flex-col lg:flex-row relative'>
      <section className="relative hidden w-full lg:w-3/5 lg:flex flex-col bg-charcoal overflow-hidden group">
      <div className="absolute inset-0 w-full h-full">
        <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1600" alt="Winding desert road at golden hour" className="w-full h-full object-cover object-center opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from charcoal/90 via-charcoal/40 to-transparent mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-terracotta/20 mix-blend-color-burn" ></div>
<div className="absolute inset-0 z-10 w-full h-full pointer-events-none p-12">

  
</div>


       </div>
      </section>
    </main>
   </div>
  )
}

export default SignIn