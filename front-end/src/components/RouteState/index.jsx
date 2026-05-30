const titleByState = {
  loading: 'Loading content',
  empty: 'Nothing here yet',
  error: 'Something went wrong',
  ready: 'Content ready',
}

const messageByState = {
  loading: 'Please wait while we fetch the latest information.',
  empty: 'There is currently no content for this section.',
  error: 'We could not load this section right now. Please try again.',
  ready: 'This is a placeholder screen connected to the route.',
}

const RouteState = ({
  pageTitle,
  state = 'ready',
  message,
  action,
  actionLabel,
}) => {
  const isLoading = state === 'loading'
  const heading = `${pageTitle}`

  return (
    <section className='route-state' aria-busy={isLoading}>
      <h1>{heading}</h1>
      <p className='route-state__status' role={isLoading ? 'status' : undefined} aria-live={isLoading ? 'polite' : 'off'}>
        <strong>{titleByState[state] ?? titleByState.ready}:</strong>{' '}
        {message ?? messageByState[state] ?? messageByState.ready}
      </p>

      {state === 'loading' && (
        <div className='route-state__spinner' aria-hidden='true'>
          <span className='route-state__dot' />
          <span className='route-state__dot' />
          <span className='route-state__dot' />
        </div>
      )}

      {action && actionLabel && (
        <button className='route-state__action' type='button' onClick={action}>
          {actionLabel}
        </button>
      )}
    </section>
  )
}

export default RouteState