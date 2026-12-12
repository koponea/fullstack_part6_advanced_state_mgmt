import { useEffect } from "react"
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Filter from './components/Filter'
import Notification from './components/Notification.jsx'

import { useAnecdoteActions, useError, useNotification } from "./store"

const App = () => {
  const { initialize } = useAnecdoteActions()
  const notification = useNotification()
  const error = useError()

  useEffect(() => { // 1st render of this comp
    initialize()
  }, [initialize]) // dep list: crea in this comp

  return (
    <div>
      <Notification message={notification} notificationClass='success' />
      <Notification message={error} />
      <Filter />
      <h2>Anecdotes</h2>
      <AnecdoteList />
      <AnecdoteForm />
    </div>
  )
}

export default App
