"use client"; // Necesario por useState, useUser y useRouter

import styles from './page.module.css'; // Importamos como CSS Module
import { useState } from 'react';
import { useRouter } from 'next/navigation'; // Importamos el hook de Next.js
import { useUser } from '../Context/UserContext'; // Ruta corregida a /app/context/
import usuarios from '../../Mockdata/Usuarios'; // Asumo que Mockdata está en la raíz

export default function LoginPage() {
    const router = useRouter(); // Usamos el nuevo hook
    const { login } = useUser(); // retorna el contexto
    
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(''); // Estado para manejar errores

    const handleClickRegister = () => {
        router.push('/login/register'); // Navegación a la página de registro
    };
    
    const handleLogin = (e) => {
        e.preventDefault();
        setError(''); // Limpiamos errores previos

        if (username.trim() === '' || password.trim() === '') {
            setError('Por favor completá todos los campos.');
            return;
        }

        const usuarioEncontrado = usuarios.find(
            (user) => user.nombre.toLowerCase() === username.toLowerCase() && user.contrasena === password
        );

        if (!usuarioEncontrado) {
            setError('Usuario o contraseña incorrectos.');
            return;
        }
        
        login({ nombre: username }); // Guardamos el usuario en el contexto
        router.push('/home'); // Redirigimos a la página de home (o /productos)
    };

    return (
        <div className={styles['login-pres-container']}>
            <div className={styles['login-pres-card']}>
                <h2 className={styles['login-title']}>Ingrese su usuario</h2>
        
                <form className={styles['login-form']} onSubmit={handleLogin}>
                    <div className={styles['form-group']}>
                        <label htmlFor="username">Usuario:</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Ingresá tu usuario"
                            required
                        />
                    </div>

                    <div className={styles['form-group']}>
                        <label htmlFor="password">Contraseña:</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Ingresá tu contraseña"
                            required
                        />
                    </div>

                    {error && <p className={styles['login-error']}>{error}</p>}

                    <button type="submit" className={styles.button}>
                        Entrar
                    </button>
                </form>
                <p className={styles['login-user-create']} onClick={handleClickRegister}>
                    <strong>¿Crear usuario?</strong>
                </p>
            </div>
        </div>
    );
}
