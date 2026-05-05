import { Link } from 'react-router-dom';

function AppLink({ to, href, children, ...props }) {
  const target = to || href || '#';
  const isExternal = /^https?:\/\//.test(target);
  const isAnchor = target.startsWith('#');

  if (isExternal || isAnchor) {
    return (
      <a href={target} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link to={target} {...props}>
      {children}
    </Link>
  );
}

export default AppLink;
