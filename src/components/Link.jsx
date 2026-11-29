// Renders a real link, or a clearly marked disabled placeholder when href is empty.
export default function Link({ href, children, className = '', ...rest }) {
  if (!href) return <span role="link" aria-disabled="true" title="Link not added yet" className={`${className} disabled-link`}>{children}</span>
  const ext = href.startsWith('http')
  return <a href={href} className={className} {...(ext ? { target: '_blank', rel: 'noreferrer noopener' } : {})} {...rest}>{children}</a>
}
