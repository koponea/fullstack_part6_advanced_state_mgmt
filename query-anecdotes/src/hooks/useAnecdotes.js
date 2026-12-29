import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getAnecdotes, createAnecdote } from '../requests'

export const useAnecdotes = () => {
    const queryClient = useQueryClient()

    const { isPending, isError, data, error } = useQuery({
        queryKey: ['anecdotes'],
        queryFn: getAnecdotes,
        retry: 5
    })


    const newAnecdoteMutation = useMutation({
        mutationFn: createAnecdote,
        onSuccess: (newAnecdote) => {
            const anecdotes = queryClient.getQueryData(['anecdotes'])
            queryClient.setQueryData(['anecdotes'], [...anecdotes, newAnecdote])
        },
        //refetchOnWindowFocus: false // re-fetch if focus changes e.g. tab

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
        vote: (anecdote) => console.log('vote, tbd muta (ane obj):', anecdote)
    }
}