const Notification = ({ message, notificationClass = 'error' }) => {
  const style = {
    color: notificationClass === 'error' ? 'red' : 'green',
    border: "solid",
    padding: 10,
    borderWidth: 1,
    marginBottom: 10,
  }

  if (message === null) {
    return null
  }

  return (
    <div style={style} className={notificationClass} data-testid="notification">
      {message}
    </div>
  )
}

export default Notification
