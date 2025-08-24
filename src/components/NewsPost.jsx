export default function NewsPost({ post }) {
  const date = new Date(post.date).toLocaleDateString("sv-SE", { year: "numeric", month: "short", day: "numeric" });
  return (
    <article className="card shadow-sm h-100">
      <div className="card-body">
        <h5 className="card-title mb-1">{post.title}</h5>
        <small className="text-muted">{date}</small>
        <p className="card-text mt-3 mb-0">{post.body}</p>
      </div>
    </article>
  );
}