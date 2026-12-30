import AnecdoteForm from './components/AnecdoteForm'
import NotificationPanel from './components/NotificationPanel'
import NotificationContext from './components/NotificationContext'

import { useAnecdotes } from './hooks/useAnecdotes'
import { useState } from 'react'

const App = () => {
  const [error, setError] = useState(null) // can show both, stacked v
  const [notification, setNotification] = useState(null)
  const [timeOutMS, setTimeOutMS] = useState(5000)

  const {
    anecdotes, isPending, vote: handleVote, isError //, error 
  } = useAnecdotes()

  if (isPending) {
    return <div>loading data...</div>
  }

  if (isError) {
    //if (error.message.includes('NetworkError'))
    return <>
      <h3>anecdote service not available due to problems in server</h3>
    </>
  }

  return (
    <NotificationContext.Provider
      value={{ error, setError, notification, setNotification, timeOutMS, setTimeOutMS }}
    >
      <div>
        
        <h3>Anecdote app</h3>

        <NotificationPanel />

        <AnecdoteForm />

        <>
          {anecdotes.map((anecdote) => (
            <div key={anecdote.id}>
              <div>{anecdote.content}</div>
              <div>
                has {anecdote.votes}
                <button onClick={() => {
                  handleVote(anecdote)
                  setNotification(`anecdote '${anecdote.content}' voted`)
                }}>vote</button>
              </div>
            </div>
          ))}
        </>

      </div>

    </NotificationContext.Provider>
  )
}

export default App