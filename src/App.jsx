import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'

export default function App() {
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchTodos()
  }, [])

  async function fetchTodos() {
    setLoading(true)
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setTodos(data)
    }
    setLoading(false)
  }

  async function addTodo(e) {
    e.preventDefault()
    const task = newTodo.trim()
    if (!task) return

    const { data, error } = await supabase
      .from('todos')
      .insert([{ task, is_complete: false }])
      .select()
      .single()

    if (error) {
      setError(error.message)
    } else {
      setTodos([data, ...todos])
      setNewTodo('')
    }
  }

  async function toggleTodo(id, completed) {
    const { data, error } = await supabase
      .from('todos')
      .update({ is_complete: !completed })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      setError(error.message)
    } else {
      setTodos(todos.map(t => (t.id === id ? data : t)))
    }
  }

  async function deleteTodo(id) {
    const { error } = await supabase.from('todos').delete().eq('id', id)

    if (error) {
      setError(error.message)
    } else {
      setTodos(todos.filter(t => t.id !== id))
    }
  }

  const remaining = todos.filter(t => !t.is_complete).length

  return (
    <div className="container">
      <header>
        <h1>KenTodo</h1>
        <p className="subtitle">
          {remaining} task{remaining !== 1 ? 's' : ''} remaining
        </p>
      </header>

      <form onSubmit={addTodo} className="add-form">
        <input
          type="text"
          value={newTodo}
          onChange={e => setNewTodo(e.target.value)}
          placeholder="What needs to be done?"
          className="todo-input"
        />
        <button type="submit" className="add-btn" disabled={!newTodo.trim()}>
          Add
        </button>
      </form>

      {error && (
        <div className="error">
          <span>Error: {error}</span>
          <button onClick={() => setError(null)}>Dismiss</button>
        </div>
      )}

      {loading ? (
        <div className="loading">Loading todos...</div>
      ) : (
        <ul className="todo-list">
          {todos.length === 0 && (
            <li className="empty">No todos yet. Add one above!</li>
          )}
          {todos.map(todo => (
            <li key={todo.id} className={`todo-item${todo.is_complete ? ' completed' : ''}`}>
              <button
                className="checkbox"
                onClick={() => toggleTodo(todo.id, todo.is_complete)}
                aria-label={todo.is_complete ? 'Mark incomplete' : 'Mark complete'}
              >
                {todo.is_complete ? '✓' : ''}
              </button>
              <span className="todo-text">{todo.task}</span>
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
                aria-label="Delete todo"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
