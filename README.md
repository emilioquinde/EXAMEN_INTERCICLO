# Sistema de Soporte Técnico - API REST

Proyecto desarrollado en Node.js y Express con Sequelize, implementado en capas (Entidad - Servicio - Controlador).  
El sistema gestiona clientes, técnicos y tickets de soporte con autenticación JWT, control de roles (ADMIN y TECNICO) y documentación mediante Swagger.

## 1. Características principales

- Arquitectura en capas (config, models, services, controllers, routes, validators, middlewares, docs, seed).
- Autenticación con JWT y control de roles.
- Hash de contraseñas con bcrypt.
- Validaciones con express-validator.
- Seguridad con Helmet, CORS y Rate Limiting.
- Documentación con Swagger UI.
- Base de datos SQLite mediante Sequelize ORM.

## 2. Requisitos previos

- Node.js versión 18 o superior
- NPM instalado
- Visual Studio Code o cualquier editor compatible
- Git instalado para control de versiones

## 3. Instalación

1. Clonar el repositorio desde GitHub:
   ```
   git clone https://github.com/emilioquinde/EXAMEN_INTERCICLO.git
   ```
2. Entrar al proyecto:
   ```
   cd EXAMEN_INTERCICLO
   ```
3. Instalar dependencias:
   ```
   npm install
   ```

## 4. Configuración

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```
JWT_SECRET=tu_secreto
JWT_EXPIRES=8h
CORS_ORIGIN=http://localhost:3000
```

Ejemplo de configuración base incluida en `.env.example`.

## 5. Ejecución del proyecto

- Para iniciar en modo desarrollo:
  ```
  npm run dev
  ```

- Para ejecutar las semillas de datos iniciales (incluye usuario ADMIN):
  ```
  npm run seed
  ```

El servidor se iniciará por defecto en:
```
http://localhost:3000/docs
```

## 6. Credenciales iniciales

Usuario administrador creado en la semilla:
```
email: admin@tech.com
password: Admin123*
```

Este usuario puede crear, editar y eliminar técnicos y tickets.

## 7. Endpoints principales

- **Autenticación**
  - POST `/api/auth/login` → Inicia sesión y genera JWT.
- **Clientes**
  - GET `/api/clientes` → Lista de clientes.
  - POST `/api/clientes` → Crear cliente.
- **Técnicos**
  - GET `/api/tecnicos` → Lista de técnicos.
  - POST `/api/tecnicos` → Crear técnico (solo ADMIN).
- **Tickets**
  - GET `/api/tickets` → Lista de tickets.
  - POST `/api/tickets` → Crear ticket.

Toda la documentación interactiva está disponible en `/docs` (Swagger UI).

## 8. Estructura del proyecto

```
src/
  config/
  models/
  services/
  controllers/
  routes/
  validators/
  middlewares/
  docs/
  seed/
package.json
README.txt
.env.example
```

## 9. Comandos útiles

- Ejecutar pruebas básicas:
  ```
  npm test
  ```
- Linter (si está configurado):
  ```
  npm run lint
  ```

## 10. Autor

Desarrollado por: Emilio Quinde  
Repositorio: https://github.com/emilioquinde/EXAMEN_INTERCICLO
