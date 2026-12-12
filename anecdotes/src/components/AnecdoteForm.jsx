import { useAnecdoteActions, useNotificationActions } from "../store"

const AnecdoteForm = () => {

    const { add } = useAnecdoteActions()
    const { notifyUser } = useNotificationActions()

    const addAnecdote = async (e) => {
        e.preventDefault()
        // can, since the input has a name='content'
        const content = e.target.anecdote.value
        await add(content)
        e.target.reset() // clr form
        await notifyUser(`you added '${content}'`)
    }
    return (
        <>
            <h2>create new</h2>
            <form onSubmit={addAnecdote}>
                <div>
                    <input name="anecdote" data-testid="new" />
                </div>
                <button type="submit">create</button>
            </form>
        </>
    )
}

export default AnecdoteForm