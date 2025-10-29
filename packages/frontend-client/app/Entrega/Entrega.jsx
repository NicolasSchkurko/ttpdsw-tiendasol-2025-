"use client"; // Necesario por useState y useRouter

import { useState } from 'react';
import styles from './Entrega.module.css'; // Importamos como CSS Module
import { useRouter } from 'next/navigation'; // Importamos el hook de Next.js

export default function Entrega({ carrito, usuario }) {
    const [formData, setFormData] = useState({
        calle: '',
        altura: '',
        piso: '',
        departamento: '',
        codigoPostal: '',
        ciudad: '',
        provincia: '',
        pais: '',
    });

    const router = useRouter(); // Usamos el nuevo hook

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!usuario) {
            alert('Debés iniciar sesión para completar la entrega.');
            router.push('/login'); // Usamos router.push para navegar
            return;
        }
        
        alert('Datos de entrega guardados correctamente.');
        // Aquí podrías, por ejemplo, limpiar el carrito o redirigir
        // router.push('/gracias-por-tu-compra');
    };

    return (
        <div className={styles['entrega-container']}>
            <h2 className={styles['entrega-title']}>Datos de Entrega</h2>
            <form className={styles['entrega-form']} onSubmit={handleSubmit}>
                <div className={styles['entrega-group']}>
                    <label htmlFor="calle">Calle:</label>
                    <input type="text" id="calle" name="calle" value={formData.calle} onChange={handleChange} required />
                </div>

                <div className={styles['entrega-group']}>
                    <label htmlFor="altura">Altura:</label>
                    <input type="text" id="altura" name="altura" value={formData.altura} onChange={handleChange} required />
                </div>

                <div className={styles['entrega-group']}>
                    <label htmlFor="piso">Piso:</label>
                    <input type="text" id="piso" name="piso" value={formData.piso} onChange={handleChange} />
                </div>

                <div className={styles['entrega-group']}>
                    <label htmlFor="departamento">Departamento:</label>
                    <input type="text" id="departamento" name="departamento" value={formData.departamento} onChange={handleChange} />
                </div>

                <div className={styles['entrega-group']}>
                    <label htmlFor="codigoPostal">Código Postal:</label>
                    <input type="text" id="codigoPostal" name="codigoPostal" value={formData.codigoPostal} onChange={handleChange} required />
                </div>

                <div className={styles['entrega-group']}>
                    <label htmlFor="ciudad">Ciudad:</label>
                    <input type="text" id="ciudad" name="ciudad" value={formData.ciudad} onChange={handleChange} required />
                </div>

                <div className={styles['entrega-group']}>
                    <label htmlFor="provincia">Provincia:</label>
                    <input type="text" id="provincia" name="provincia" value={formData.provincia} onChange={handleChange} required />
                </div>

                <div className={styles['entrega-group']}>
                    <label htmlFor="pais">País:</label>
                    <input type="text" id="pais" name="pais" value={formData.pais} onChange={handleChange} required />
                </div>

                <button type="submit" className={styles['entrega-button']}>Guardar</button>
            </form>
        </div>
    );
}
