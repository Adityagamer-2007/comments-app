import { useState } from 'react'

function CommentForm({ addComment }) {
  // One state object stores both controlled form fields.
  const [form, setForm] = useState({ name: '', comment: '' })

  function handleChange(e) {
    // Update only the field that triggered the change.
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!form.name.trim() || !form.comment.trim()) {
      alert('Please fill all fields!')
      return
    }

    // Send the values to the parent through a prop, then clear the form.
    addComment(form)
    setForm({ name: '', comment: '' })
  }

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input
        type="text"
        id="name"
        name="name"
        placeholder="Enter your name"
        value={form.name}
        onChange={handleChange}
      />

      <label htmlFor="comment">Comment</label>
      <textarea
        id="comment"
        name="comment"
        rows={3}
        placeholder="Write your comment..."
        value={form.comment}
        onChange={handleChange}
      />

      <button type="submit" className="btn">
        Post Comment
      </button>
    </form>
  )
}

export default CommentForm
