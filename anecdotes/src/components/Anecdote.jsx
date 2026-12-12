
import { useAnecdoteActions, useNotificationActions } from "../store"

const Anecdote = ({ anecdote }) => {
    const { vote } = useAnecdoteActions()
    const { notifyUser, setTimeoutValue } = useNotificationActions()

    const handleVote = async (id) => {
        await vote(id)
        await setTimeoutValue(5000)
        await notifyUser(`You voted '${anecdote.content}'`)
    }

    return (
        <>
            <div key={anecdote.id}>
                <div>{anecdote.content}</div>
                <div>
                    has {anecdote.votes}
                    <button onClick={() => handleVote(anecdote.id)}>vote</button>
                </div>
            </div>
        </>)
}

export default Anecdote