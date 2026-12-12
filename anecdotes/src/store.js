import { isEmpty } from 'lodash'
import { create } from 'zustand'
import { useShallow } from "zustand/react/shallow"
import anecdoteService from './services/anecdotes'

const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  filter: null,
  actions: {
    vote: id => set(state => {
      console.log('vote', id)
      const voted = state.anecdotes.map(
        a => a.id === id ? { ...a, votes: a.votes + 1 } : a)
      return ({
        anecdotes: voted.toSorted((a, b) => b.votes - a.votes) // desc
      })
    }),
    add: async (content) => {
      const anecdote = await anecdoteService.createNew(content)
      anecdote && set(state => ({
        anecdotes: [...state.anecdotes, anecdote]
      }))
    },
    setFilter: value => set(() => ({ filter: value })),
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set(() => ({ anecdotes }))
    }
  },
}))

export const useAnecdotes = () => useAnecdoteStore(useShallow(({ anecdotes, filter }) => {
  console.log('filter', filter) // debug: instant for each letter - changehandler
  const filtered = isEmpty(filter)
    ? anecdotes
    : anecdotes.filter(a => a.content.includes(filter))
  return filtered
}))
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)
