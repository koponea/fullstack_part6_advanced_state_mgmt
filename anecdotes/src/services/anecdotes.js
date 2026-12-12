const baseUrl = 'http://localhost:3001/anecdotes'

const buildPostOptions = content => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ content, votes: 0 }),
})

const buildPutOptions = anecdoteObj => ({
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(anecdoteObj),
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

const update = async (id, anecdote) => {
    const response = await fetch(`${baseUrl}/${id}`,
        buildPutOptions(anecdote)
    )

    if (!response.ok) {
        throw new Error('Failed to update anecdote')
    }

    return await response.json() // the updated obj
}

const destroy = async (id) => {
  const response = await fetch(`${baseUrl}/${id}`, { method: 'DELETE'})

  if (!response.ok) {
    throw new Error('Failed to remove anecdote')
  }
  return
}

export default { createNew, getAll, update, destroy }
