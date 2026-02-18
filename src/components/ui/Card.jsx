function Card({ title, children }) {
  return (
    <article className="card">
      <h1>{title}</h1>
      {children}
    </article>
  )
}

export default Card
