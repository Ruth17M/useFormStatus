import { useFormStatus } from 'react-dom';
import '../style/SubmitButton.css';
 
function SubmitButton() {
  const { pending } = useFormStatus();
 
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className={`submit-btn ${pending ? 'submit-btn--pending' : ''}`}
    >
      {pending ? (
        <>
          <span className="spinner" aria-hidden="true" />
          Guardando...
        </>
      ) : (
        'Guardar'
      )}
    </button>
  );
}

export default SubmitButton;