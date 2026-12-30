import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getAnecdotes, createAnecdote, updateAnecdote } from '../requests'

export const useAnecdotes = () => {
    const queryClient = useQueryClient()

    const { isPending, isError, data, error } = useQuery({
        queryKey: ['anecdotes'],
        queryFn: getAnecdotes,
        retry: 3
    })


    const newAnecdoteMutation = useMutation({
        mutationFn: createAnecdote,
        onSuccess: (newAnecdote) => {
            console.log('successful add of:', newAnecdote)
            // let's play that the data is not big - invalidate to re-fetch
            queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
            //const anecdotes = queryClient.getQueryData(['anecdotes'])
            //queryClient.setQueryData(['anecdotes'], [...anecdotes, newAnecdote])
        },
    })

    const updateAnecdoteMutation = useMutation({
        mutationFn: updateAnecdote,
        onSuccess: (anecdote) => {
            const anecdotes = queryClient.getQueryData(['anecdotes'])
            queryClient.setQueryData(['anecdotes'], anecdotes.map(
                a => a.id === anecdote.id ? anecdote : a
            ))
        },
        refetchOnWindowFocus: false // re-fetch if focus changes e.g. tab
    })

    return {
        anecdotes: data,
        isPending,
        isError,
        error,
        addAnecdote: (content) => {
            console.log('add ane:', content)
            newAnecdoteMutation.mutate({ content, votes: 0 })
        },
        vote: (anecdote) => {
            console.log('vote, tbd muta (ane obj):', anecdote)
            updateAnecdoteMutation.mutate(
                { ...anecdote, votes: anecdote.votes + 1 }
            )
        }
    }
}
