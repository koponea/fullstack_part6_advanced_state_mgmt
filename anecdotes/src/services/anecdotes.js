const baseUrl = 'http://localhost:3001/anecdotes'

const buildPostOptions = content => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ content, votes: 0 }),
})

const getAll = async () => {
    const response = await fetch(baseUrl)

    if (!response.ok) {
        throw new Error('Failed to fetch anecdotes')
    }

    const data = await response.json()
    console.log('getall, resp', data)
    return data
}

const createNew = async (content) => {
    const response = await fetch(baseUrl, buildPostOptions(content))

    if (!response.ok) {
        throw new Error('Failed to create anecdote')
    }

    const data = await response.json()
    console.log('create, resp', data)
    return data
}

export default { getAll, createNew }
