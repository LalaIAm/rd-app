import RouteState from '../../components/RouteState'

const Dashboard = () => {
  return (
    <RouteState
      pageTitle='Dashboard'
      state='loading'
      message='Dashboard widgets are still loading from a pending data source.'
    />
  )
}

export default Dashboard
