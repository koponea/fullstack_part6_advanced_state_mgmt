import { create } from 'zustand'

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = anecdote => ({
  content: anecdote,
  id: getId(),
  votes: 0
})

const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  actions: {
    vote: id => set(state => {
      console.log('vote', id)
      const voted = state.anecdotes.map(
          a => a.id === id ? { ...a, votes: a.votes + 1 } : a)
      return ({
        anecdotes: voted.toSorted((a, b) => b.votes - a.votes) // desc
      })
    }),
    add: content => set(state => ({
      anecdotes: [...state.anecdotes, asObject(content)]
    }))
  },
}))

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes)
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)
