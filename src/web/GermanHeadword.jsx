// saathi: a German headword with its article coloured (der blue · die red · das green) and the plural.
export default function GermanHeadword({ word, className = '', plural = true, as: Tag = 'strong' }) {
  const article = word.article
  const rest = article ? word.de.slice(article.length + 1) : word.de
  return (
    <Tag className={`saathi-headword ${className}`} lang="de">
      {article && <span className={`saathi-art saathi-art-${article}`}>{article} </span>}
      {rest}
      {plural && word.plural && <small className="saathi-plural">{word.plural}</small>}
    </Tag>
  )
}
