import { useAnecdoteActions } from "../store"

const AnecdoteForm = () => {

    const { add } = useAnecdoteActions()

    const addAnecdote = event => {
        event.preventDefault()
        // can, since the input has a name='content'
        const content = event.target.content.value
        add(content)
        event.target.reset() // clr form
    }
    return (<>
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