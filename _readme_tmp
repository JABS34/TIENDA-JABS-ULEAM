# Deber React Parte 5 - Publicación en Netlify con Variables de Entorno

**Estudiante:** BERMELLO SANCHEZ JONTHAN ALEXANDER  
**Correo:** e1350715551@live.uleam.edu.ec  
**Asignatura:** Aplicaciones Web II  
**Página Publicada en Netlify:** https://tienda-jabs-uleam.netlify.app  
**Repositorio Azure DevOps:** Deber-React-Parte-5  

## Descripción del Proyecto
Esta quinta y última entrega del proyecto **Catálogo Dinámico de Productos (React)** consiste en la migración de la configuración local a **variables de entorno**, la optimización del build para producción, el soporte de redirecciones en servidores estáticos (SPA), y el despliegue público en **Netlify** autenticado con **Microsoft Entra ID** (ULEAM) y consumiendo la API de Azure.

## Estructura de Variables de Entorno (.env)
Se requiere el archivo `.env` en la raíz del proyecto:
```env
VITE_CLIENT_ID=3b754877-2e11-4712-a720-d306b9866380
VITE_TENANT_ID=uleam.edu.ec
VITE_API_URL=https://app-react-uleam.azurewebsites.net/api/registros
```

## Instrucciones para Ejecutar
1. Clonar el repositorio.
2. Copiar la plantilla de entorno:
   ```bash
   copy .env.example .env
   ```
3. Instalar dependencias:
   ```bash
   npm install
   ```
4. Iniciar servidor de desarrollo (puerto 5173):
   ```bash
   npm run dev
   ```
5. Probar build de producción en local (puerto 4173):
   ```bash
   npm run build
   npm run preview
   ```
