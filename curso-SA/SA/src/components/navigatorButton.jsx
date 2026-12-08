import { useNavigate } from 'react-router-dom';

function BotaoNavegacao({ path, children, className }) {
  const navigate = useNavigate();

  return (
    <button
      className={className}
      onClick={() => navigate(path)}
    >
      {children}
    </button>
  );
} export default BotaoNavegacao;