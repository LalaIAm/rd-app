import RouteState from '../../components/RouteState'

const Home = () => {
  return (
    <RouteState
      pageTitle='Home'
      state='ready'
      message='Welcome. Use the navigation to visit each placeholder screen and verify route behavior.'
    />
  )
}

export default Home