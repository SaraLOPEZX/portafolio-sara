export default function TagList({ items }) {
  return (
    <ul className="flex flex-wrap gap-2" role="list">
      {items.map((item) => <li key={item} className="tag">{item}</li>)}
    </ul>
  )
}
