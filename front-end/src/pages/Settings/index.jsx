import RouteState from '../../components/RouteState'

const Settings = () => {
  return (
    <RouteState
      pageTitle='Settings'
      state='error'
      message='Settings could not be loaded. This simulates a failed destination state.'
    />
  )
}

export default Settings
