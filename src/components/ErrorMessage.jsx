import { RefreshCcw } from 'lucide-react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="alert" role="alert">
      <div>
        <strong>Запрос не выполнен</strong>
        <p>{message}</p>
      </div>

      {onRetry ? (
        <button className="button button--ghost" type="button" onClick={onRetry}>
          <RefreshCcw size={17} aria-hidden="true" />
          Повторить
        </button>
      ) : null}
    </div>
  );
}
