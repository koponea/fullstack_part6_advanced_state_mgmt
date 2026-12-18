
import { useAnecdoteActions, useNotificationActions } from "../store"

const Anecdote = ({ anecdote }) => {
    const { vote, destroy } = useAnecdoteActions()
    const { notifyUser, setTimeoutValue } = useNotificationActions()

    const handleVote = async (id) => {
        await vote(id)
        await setTimeoutValue(5000)
        await notifyUser(`you voted '${anecdote.content}'`)
    }
    const dataTestid = `anecdote-${anecdote.id}`

    return (
        <>
            <div key={anecdote.id}>
                <div data-testid={dataTestid}>{anecdote.content}</div>
                <div>
                    has {anecdote.votes}
                    <button onClick={() => handleVote(anecdote.id)}>vote</button>
                    {anecdote.votes === 0
                        ? <button onClick={() => destroy(anecdote.id)}>delete</button>
                        : null}
                </div>
            </div>
        </>)
}

export default Anecdote