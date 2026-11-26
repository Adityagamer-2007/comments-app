import { useState } from 'react'
import CommentForm from './CommentForm.jsx'
import CommentList from './CommentList.jsx'
import './App.css'

function App() {
  // Keep the comments in the parent so both child components can use them.
  const [comments, setComments] = useState([])

  function addComment(data) {
    const newComment = {
      id: Date.now(),
      name: data.name,
      comment: data.comment,
    }

    // Put the newest comment first in the list.
    setComments([newComment, ...comments])
  }

  return (
    <main className="container">
      <h1>💬 Comments Form</h1>
      <CommentForm addComment={addComment} />
      <CommentList comments={comments} />
    </main>
  )
}

export default App
