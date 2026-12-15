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

        const {result: anecdotesResult } = renderHook(() => useAnecdotes())
        expect(anecdotesResult.current).toContainEqual(mockDefaultAnecdotes[0])
        expect(anecdotesResult.current).toHaveLength(mockDefaultAnecdotes.length)
    })
})
