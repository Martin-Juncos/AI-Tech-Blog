function renderBlock(block, index) {
  if (block.type === 'heading') {
    return <h2 key={`${block.type}-${index}`}>{block.content}</h2>
  }

  if (block.type === 'list') {
    return (
      <ul key={`${block.type}-${index}`}>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }

  if (block.type === 'quote') {
    return <blockquote key={`${block.type}-${index}`}>{block.content}</blockquote>
  }

  return <p key={`${block.type}-${index}`}>{block.content}</p>
}

export function ArticleContent({ content }) {
  return <section className="editorial-copy">{content.map(renderBlock)}</section>
}
