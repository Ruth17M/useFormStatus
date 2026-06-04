import { useState } from 'react';
import SubmitButton from './SubmitButton.jsx';
import '../style/Contactform.css';

async function saveContact(formData) {
  const nombre = formData.get('nombre');
  const email  = formData.get('email');

  await new Promise((resolve) => setTimeout(resolve, 1500));

  console.log('Contacto guardado:', { nombre, email });
}

function validateForm({ nombre, email }) {
  const errors = {};

  if (!nombre.trim()) {
    errors.nombre = 'El nombre es obligatorio.';
  } else if (nombre.trim().length < 2) {
    errors.nombre = 'El nombre debe tener al menos 2 caracteres.';
  }

  if (!email.trim()) {
    errors.email = 'El correo es obligatorio.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Ingresa un correo válido (ej. ruth@mail.com).';
  }

  return errors;
}

function ContactForm() {
  const [valores,  setValores]  = useState({ nombre: '', email: '' });
  const [errors,   setErrors]   = useState({});
  const [success,  setSuccess]  = useState(false);

  function handleBlur(field) {
    const newErrors = validateForm(valores);
    setErrors((prev) => ({
      ...prev,
      [field]: newErrors[field] ?? '',
    }));
  }

  async function handleAction(formData) {
    const newErrors = validateForm(valores);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    await saveContact(formData);
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      setValores({ nombre: '', email: '' });
    }, 2000);
  }

  return (
    <form action={handleAction} className="contact-form" noValidate>
      <h2 className="contact-form__title">Nuevo contacto</h2>

      <div className="form-group">
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          placeholder="Ruth"
          value={valores.nombre}
          onChange={(e) => setValores((prev) => ({ ...prev, nombre: e.target.value }))}
          onBlur={() => handleBlur('nombre')}
          className={errors.nombre ? 'input--error' : ''}
        />
        <span className="error-msg" role="alert">{errors.nombre}</span>
      </div>

      <div className="form-group">
        <label htmlFor="email">Correo electrónico</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="ruth@mail.com"
          value={valores.email}
          onChange={(e) => setValores((prev) => ({ ...prev, email: e.target.value }))}
          onBlur={() => handleBlur('email')}
          className={errors.email ? 'input--error' : ''}
        />
        <span className="error-msg" role="alert">{errors.email}</span>
      </div>

      <SubmitButton />

      {success && (
        <p className="success-msg">✓ Contacto guardado correctamente.</p>
      )}
    </form>
  );
}

export default ContactForm;