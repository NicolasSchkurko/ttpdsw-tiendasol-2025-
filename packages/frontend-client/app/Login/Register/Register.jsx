"use client"; // Necesario por useState y useRouter

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css'; // Importamos como CSS Module
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    phone: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validación simple
    if (!formData.username || !formData.password || !formData.email) {
      setError('Por favor completá usuario, contraseña y email.');
      return;
    }

    // Lógica de registro (aquí iría tu mock o API call)
    console.log('Usuario registrado:', formData);

    // Simular éxito y redirigir
    alert('¡Usuario registrado con éxito!');
    router.push('/login'); // Redirigir a la página de login
  };

  return (
    <div className={styles['register-container']}>
      <h2 className={styles['register-title']}>Registro de Usuario</h2>
      <form className={styles['register-form']} onSubmit={handleSubmit}>
        <div className={styles['form-group']}>
          <label htmlFor="username">Nombre de usuario:</label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Ingresá tu nombre de usuario"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles['form-group']}>
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Ingresá tu contraseña"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles['form-group']}>
          <label htmlFor="email">Correo electrónico:</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Ingresá tu email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles['form-group']}>
          <label htmlFor="phone">Teléfono (Opcional):</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="Ingresá tu número de teléfono"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        {error && <p className={styles['register-error']}>{error}</p>}

        <button type="submit" className={styles['register-button']}>
          Registrarse
        </button>
      </form>
      <Link href="/login" className={styles['back-to-login']}>
        ¿Ya tenés cuenta? Volver a Iniciar Sesión
      </Link>
    </div>
  );
}
