import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { useAnecdotes } from './hooks/useAnecdotes'

const App = () => {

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
    <div>
      <h3>Anecdote app</h3>

      <Notification />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
      <AnecdoteForm />

    </div>
  )
}

export default App