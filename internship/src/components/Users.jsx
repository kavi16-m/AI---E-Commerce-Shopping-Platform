import { useState } from 'react'

function Users() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [message, setMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  async function addUser(event) {
    event.preventDefault()
    setMessage('Saving...')

    try {
      const response = await fetch('http://localhost:5000/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!response.ok) throw new Error('Could not save user')

      setForm({ name: '', email: '', phone: '' })
      setMessage('User added successfully.')
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <main className="page">
      <h1>Add User</h1>
      <form onSubmit={addUser}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Phone
          <input name="phone" value={form.phone} onChange={handleChange} required />
        </label>
        <button type="submit">Add User</button>
      </form>
      {message && <p role="status">{message}</p>}
    </main>
  )
}

export default Users
