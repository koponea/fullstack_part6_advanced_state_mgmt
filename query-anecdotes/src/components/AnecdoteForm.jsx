import { useAnecdotes } from "../hooks/useAnecdotes"
import NotificationContext from '../NotificationContext'
import { useContext } from 'react'

const AnecdoteForm = () => {

  const { addAnecdote: addAnecdoteToServer } = useAnecdotes()
  const { setNotification } = useContext(NotificationContext)


  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value // inp f has 'name'
    event.target.reset()
    addAnecdoteToServer(content)
    setNotification(`you added '${content}'`)
    setTimeout(() => { setNotification(null) }, 5000);
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm