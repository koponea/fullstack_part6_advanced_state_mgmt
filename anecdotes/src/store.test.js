import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useAnecdoteStore, { useAnecdoteActions, useAnecdotes } from './store'
import anecdoteService from './services/anecdotes'

vi.mock('./services/anecdotes', () => ({
    default: {
        getAll: vi.fn(),
        // createNew: vi.fn(),
        update: vi.fn(),
        // destroy: vi.fn(),
    }
}))

const mockDefaultAnecdotes = [
    { id: 9, votes: 5, content: 'the only ane content' },
]
const mockUnsorted = [
    { id: 1, votes: 2, content: '1st ane från århus stad' },
    { id: 2, votes: 5, content: '2nd ane from helsinki city' },
    { id: 3, votes: 0, content: '3rd ane helsinki citystä' },
    { id: 4, votes: 1, content: '4th ane frän villinge by' },
]

beforeEach(() => {
    useAnecdoteStore.setState({ anecdotes: [], filter: null })
    vi.clearAllMocks()
})

describe('useAnecdoteActions', () => {
    it('anecdotes are initialized form service', async () => {
        anecdoteService.getAll.mockResolvedValue(mockDefaultAnecdotes)

        const { result } = renderHook(() => useAnecdoteActions())

        await act(async () => {
            await result.current.initialize()
        })

        const { result: anecdotesResult } = renderHook(() => useAnecdotes())
        expect(anecdotesResult.current).toContainEqual(mockDefaultAnecdotes[0])
        expect(anecdotesResult.current).toHaveLength(mockDefaultAnecdotes.length)
    })

    it('anecdotes are sorted', async () => {
        const sorted = [
            // after api getall organized by store
            mockUnsorted[1], mockUnsorted[0], mockUnsorted[3], mockUnsorted[2]
        ]

        anecdoteService.getAll.mockResolvedValue(mockUnsorted)

        const { result } = renderHook(() => useAnecdoteActions())
        await act(async () => {
            await result.current.initialize()
        })

        const { result: anecdotesResult } = renderHook(() => useAnecdotes())
        console.log(anecdotesResult.current)

        expect(anecdotesResult.current).toHaveLength(4)
        expect(anecdotesResult.current).toEqual(sorted) // checks order
    })

    it('returns all anecdotes when no filter set', async () => {
        // filter directly in store useAnecdotes already
        useAnecdoteStore.setState({ anecdotes: mockUnsorted })
        const { result: anecdotesResult } = renderHook(() => useAnecdotes())
        console.log(anecdotesResult.current)

        expect(anecdotesResult.current).toHaveLength(4)
        expect(anecdotesResult.current).toEqual(mockUnsorted)
    })

    it('filters anecdotes', async () => {
        // filter directly in store useAnecdotes already
        const filteredByHelsinki = [mockUnsorted[1], mockUnsorted[2]]

        useAnecdoteStore.setState({ anecdotes: mockUnsorted, filter: 'helsinki' })
        const { result: anecdotesResult } = renderHook(() => useAnecdotes())
        console.log(anecdotesResult.current)

        expect(anecdotesResult.current).toEqual(filteredByHelsinki)
    })

    it('voting increases number of votes for anecdote', async () => {
        anecdoteService.update.mockResolvedValue(
            { ...mockDefaultAnecdotes[0], votes: mockDefaultAnecdotes[0].votes + 1 })
        useAnecdoteStore.setState({ anecdotes: mockDefaultAnecdotes })

        const { result } = renderHook(() => useAnecdoteActions())

        await act(async () => {
            await result.current.vote(9)
        })

        const { result: anecdotesResult } = renderHook(() => useAnecdotes())
        console.log(anecdotesResult)

        expect(anecdotesResult.current[0].votes)
            .toBe(mockDefaultAnecdotes[0].votes + 1)
    })
})
