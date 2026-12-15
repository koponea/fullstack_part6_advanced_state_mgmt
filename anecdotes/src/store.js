import { isEmpty } from 'lodash'
import { create } from 'zustand'
import { useShallow } from "zustand/react/shallow"
import anecdoteService from './services/anecdotes'

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: null,
  actions: {
    vote: async (id) => {
      const ane = get().anecdotes.find(a => a.id === id)
      const modified = { ...ane, votes: ane.votes + 1 }

      // it will be a bit exhaustive to set all,
      // so store will do desc sorting when getting or voting
      const updated = await anecdoteService.update(id, modified)

      updated && set(state => {
        console.log('vote', id)
        const voted = state.anecdotes.map(a => a.id === id ? updated : a)
        return ({
          anecdotes: voted.toSorted((a, b) => b.votes - a.votes) // desc
        })
      })
    },
    add: async (content) => {
      const anecdote = await anecdoteService.createNew(content)
      anecdote && set(state => ({
        anecdotes: [...state.anecdotes, anecdote]
      }))
    },
    destroy: async (id) => {
      await anecdoteService.destroy(id)
      set(state => ({ anecdotes: state.anecdotes.filter(a => a.id !== id) }))
    },
    setFilter: value => set(() => ({ filter: value })),
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      // fe will do desc sorting when fetching
      set(() => ({ anecdotes: anecdotes.toSorted((a, b) => b.votes - a.votes) }))
    }
  },
}))

const useNotificationStore = create((set, get) => ({
  notification: null,
  error: null,
  timeOutMS: 10000,
  timeOutMSError: 10000,
  actions: {
    setTimeoutValue: millis => set(() => ({ timeOutMS: millis })),
    setTimeoutValueError: millis => set(() => ({ timeOutMSError: millis })),
    notifyUser: notification => {
      set(() => ({ notification }))
      setTimeout(() => { set(() => ({ notification: null })) }, get().timeOutMS);
    },
    notifyUserOfError: error => {
      set(() => ({ error }))
      setTimeout(() => { set(() => ({ error: null })) }, get().timeOutMSError);
    },
  }
}))

export const useAnecdotes = () => useAnecdoteStore(useShallow(({ anecdotes, filter }) => {
  // debug: instant for each letter - changehandler
  const filtered = isEmpty(filter)
    ? anecdotes
    : anecdotes.filter(a => a.content.includes(filter))
  return filtered
}))
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)

export const useError = () => useNotificationStore((state) => state.error)
export const useNotification = () => useNotificationStore((state) => state.notification)
export const useNotificationActions = () => useNotificationStore((state) => state.actions)

export default useAnecdoteStore