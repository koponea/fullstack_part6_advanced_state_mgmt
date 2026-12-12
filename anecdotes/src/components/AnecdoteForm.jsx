import { useAnecdoteActions, useNotificationActions } from "../store"

const AnecdoteForm = () => {

    const { add } = useAnecdoteActions()
    const { notifyUser } = useNotificationActions()

    const addAnecdote = async (e) => {
        e.preventDefault()
        // can, since the input has a name='content'
        const content = e.target.content.value
        await add(content)
        e.target.reset() // clr form
        await notifyUser(`You added '${content}'`)
    }
    return (
        <>
            <h2>create new</h2>
            <form onSubmit={addAnecdote}>
                <div>
                    <input name="content" data-testid="new" />
                </div>
                <button type="submit">create</button>
            </form>
        </>
    )
}

export default AnecdoteForm