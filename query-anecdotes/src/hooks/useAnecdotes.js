import { useQuery } from '@tanstack/react-query'
import { getAnecdotes } from '../requests'

export const useAnecdotes = () => {
    //const queryClient = useQueryClient() // muta

    const { isPending, isError, data, error } = useQuery({
        queryKey: ['anecdotes'],
        queryFn: getAnecdotes,
        retry: 5
    })

    return {
        anecdotes: data,
        isPending,
        isError,
        error,
        addAnecdote: (anecdote) => console.log('add, tbd muta (ane str): ', anecdote),
        vote: (anecdote) => console.log('vote, tbd muta (ane obj):', anecdote)
    }
}