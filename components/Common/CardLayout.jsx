const CardLayout = ({ children, className = '' }) => (
  <article className={`card ${className}`}>{children}</article>
);

export default CardLayout;
