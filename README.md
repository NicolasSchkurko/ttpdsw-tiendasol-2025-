
# ☀️ Tienda Sol - Plataforma de Comercio Electrónico
> **Trabajo Práctico Anual - 2025** **Materia:** Desarrollo de Software (DDS) **Institución:** UTN FRBA - Ingeniería en Sistemas de Información **Grupo:** 1

## 📖 Sobre el Proyecto

**Tienda Sol** es una solución de comercio electrónico diseñada para permitir a pequeñas y medianas empresas gestionar sus ventas digitales sin barreras técnicas. El proyecto simula un entorno real de desarrollo, abarcando desde la concepción de la idea hasta el despliegue en producción de una arquitectura escalable.

Este repositorio integra todo el ecosistema de la aplicación: un frontend dinámico y un backend robusto, facilitando la gestión del ciclo de vida del software.

### 🚀 El Viaje de Desarrollo

Desarrollamos esta plataforma **desde cero**. El camino implicó arrancar con una hoja en blanco y terminar orquestando una arquitectura compleja en la nube. Fue un viaje desafiante de 4 iteraciones donde aprendimos a investigar tecnologías nuevas, resolver errores inesperados y trabajar con metodologías ágiles.

[📄 Ver Enunciado de la 1ra Entrega](https://docs.google.com/document/d/1Um3bxakFI9IkesEwQ4i3EMp7j4z1IqEV-JZPHtI4IGg/edit?tab=t.0#heading=h.csnyxti7soc4 "null")

## 🔗 Demo y Documentación

-   **🌐 Aplicación Desplegada (Frontend):** [https://frontend-ttpdsw-tiendasol-2025.vercel.app](https://frontend-ttpdsw-tiendasol-2025.vercel.app "null")
    
-   **📄 Documentación de API (Swagger):**
    
    -   _Para ver la documentación, es necesario correr el proyecto localmente y acceder a:_ `http://localhost:3000/api-docs/#/`
        

## 🛠 Tech Stack & Arquitectura

El sistema utiliza el stack **MERN** y una estrategia de infraestructura moderna:

-   **Frontend:** React (Create React App).
    
-   **Backend:** Node.js + Express (API REST).
    
-   **Base de Datos:**
    
    -   _Desarrollo:_ Persistencia en memoria / Local.
        
    -   _Producción:_ Migración a cluster en la nube con **MongoDB Atlas**.
        
-   **Infraestructura:**
    
    -   Gestión de paquetes con `npm workspaces`.
        
    -   Despliegue de Frontend en **Vercel**.
        
    -   Despliegue de Backend en **Railway**.
        

## ⚙️ Funcionalidades Principales

El sistema cubre los flujos esenciales de un e-commerce:

1.  **Gestión de Pedidos:** Creación de pedidos validando stock, consulta de historial y cancelación (antes del envío).
    
2.  **Catálogo:** Búsqueda y visualización de productos.
    
3.  **Notificaciones:** Sistema de avisos para vendedores (nuevos pedidos/cancelaciones) y compradores (envíos).
    
4.  **Admin:** Marcado de pedidos como "Enviados" por parte del vendedor.
    
5.  **Health Check:** Endpoint de monitoreo del estado del servicio.
    

### Modelo de Dominio (Diagrama de Clases)

El diseño del backend se basó en una arquitectura en capas, siguiendo el siguiente modelo de clases inicial:

_(Nota: Asegúrate de guardar la imagen del diagrama como `chart.png` en la raíz del repo)_

## 🚀 Inicio Rápido (Instalación Local)

Seguí estos pasos para poner en marcha el proyecto en tu máquina:

### 1. Instalación de Dependencias

Desde la raíz del proyecto, ejecutá:

```
npm install


```

Esto instalará todas las dependencias necesarias.

### 2. Configuración de Variables de Entorno

Es necesario configurar las variables de entorno para que los servicios se comuniquen correctamente.

#### Backend (`packages/backend/.env`)

Creá un archivo `.env` en el directorio `packages/backend` con el siguiente contenido:

```
DB_USERS_URI=""
FRONTEND_URL="http://localhost:4000"
SERVER_URL="http://localhost:3000"

```

#### Frontend (`packages/frontend/.env`)

Creá un archivo `.env` en el directorio `packages/frontend` con el siguiente contenido:

```
REACT_APP_API_URL="http://localhost:3000/api"

```

### 3. Ejecución de la Aplicación

Podés iniciar los servicios por separado o en conjunto:

-   **Modo Desarrollo (Ambos):** Inicia backend (con hot-reload) y frontend a la vez.
    
    ```
    npm run start:dev
    
    
    ```
    
-   **Solo Backend:**
    
    ```
    npm run dev:backend   # Desarrollo (reinicio automático)
    npm run start:backend # Producción
    
    
    ```
    
-   **Solo Frontend:**
    
    ```
    npm run start:frontend
    
    
    ```
    

## 👥 Autores

**Grupo 1 - DDS 2025**

-   Schkurko Nicolas
    
-   Martines Facundo Ezequiel
    
-   Carusi Facundo Pablo
    
-   Brussa Brisa Aylen
    

_Hecho con ❤️ y mucho café para la UTN FRBA._
