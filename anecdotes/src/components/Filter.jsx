import { useAnecdoteActions } from "../store"

const Filter = () => {
    const { setFilter } = useAnecdoteActions()

    const handleChange = (event) => {
        event.preventDefault()
        // the value of the input field is in event.target.value
        setFilter(event.target.value)
        event.target.reset() // clr form
    }
    const style = {
        marginBottom: 10
    }

    return (
        <div style={style}>
            filter <input onChange={handleChange} data-testid="filter" />
        </div>
    )
}

export default Filter