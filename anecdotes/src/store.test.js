import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useAnecdoteStore, { useAnecdoteActions, useAnecdotes } from './store'
import anecdoteService from './services/anecdotes'

vi.mock('./services/anecdotes', () => ({
    default: {
        getAll: vi.fn(),
        // createNew: vi.fn(),
        // update: vi.fn(),
        // destroy: vi.fn(),
    }
}))

const mockDefaultAnecdotes = [
    { id: 1, votes: 2, content: '1st content' },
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
        const mockUnsorted = [
            { id: 1, votes: 2, content: '1st content' },
            { id: 2, votes: 5, content: '2nd content' },
            { id: 3, votes: 0, content: '3rd content' },
            { id: 4, votes: 1, content: '4th content' },
        ]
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
})
