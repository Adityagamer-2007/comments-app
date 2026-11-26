function CommentList({ comments }) {
  return (
    <section className="comments-section">
      <h2>Recent Comments ({comments.length})</h2>
      {/* map() turns each comment passed in through props into a card. */}
      {comments.map((item) => (
        <div key={item.id} className="comment-card">
          <strong>{item.name}</strong>
          <p>{item.comment}</p>
        </div>
      ))}
    </section>
  )
}

export default CommentList
