import { useEffect } from "react"
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Filter from './components/Filter'
import { useAnecdoteActions } from "./store"

const App = () => {
  const { initialize } = useAnecdoteActions()

  useEffect(() => { // 1st render of this comp
    initialize()
  }, [initialize]) // dep list: crea in this comp

  return (
    <div>
      <Filter />
      <h2>Anecdotes</h2>
      <AnecdoteList />
      <AnecdoteForm />
    </div>
  )
}

export default App
