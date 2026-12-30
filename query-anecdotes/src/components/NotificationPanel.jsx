
import { useContext } from "react"
import NotificationContext from "../NotificationContext"
import Notification from "./Notification"

const NotificationPanel = () => {

  const { error, notification } = useContext(NotificationContext)

  return <>
    <Notification message={notification} notificationClass='success' />
    <Notification message={error} />
  </ >
}

export default NotificationPanel
