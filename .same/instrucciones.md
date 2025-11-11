# Sistema de Solicitudes de Eliminación de Cuenta

## Descripción

Este sistema permite a los usuarios de la aplicación "Venta Sut" enviar solicitudes para eliminar su cuenta. Las solicitudes se guardan en archivos .txt y pueden ser revisadas por los administradores a través de un panel protegido con contraseña.

## Páginas del Sistema

### 1. Formulario Público (/)
**URL:** `http://localhost:3000/`

Esta es la página principal donde los usuarios pueden enviar sus solicitudes de eliminación de cuenta.

**Campos del formulario:**
- Nombre Completo (obligatorio)
- Correo Electrónico (obligatorio)
- Teléfono (opcional)
- Usuario en Venta Sut (obligatorio)
- Motivo de Eliminación (obligatorio)

Al enviar el formulario, se crea un archivo .txt en la carpeta `/solicitudes/` con toda la información proporcionada.

### 2. Panel de Administración (/admin)
**URL:** `http://localhost:3000/admin`
**Contraseña:** `admin2024`

Este panel está protegido con contraseña y permite ver todas las solicitudes enviadas.

**Funcionalidades:**
- Ver todas las solicitudes ordenadas por fecha (más recientes primero)
- Ver el contenido completo de cada solicitud
- Recargar la lista de solicitudes
- Cerrar sesión

## Cómo Funciona

1. **Usuario envía solicitud:**
   - Completa el formulario en la página principal
   - Hace clic en "Enviar Solicitud"
   - Recibe confirmación de que la solicitud fue enviada

2. **Sistema guarda la solicitud:**
   - Se crea un archivo .txt con formato: `solicitud_YYYY-MM-DDTHH-MM-SS.txt`
   - El archivo contiene toda la información del usuario
   - Se guarda en la carpeta `/solicitudes/`

3. **Administrador revisa solicitudes:**
   - Accede a `/admin`
   - Ingresa la contraseña: `admin2024`
   - Ve todas las solicitudes en orden cronológico
   - Puede procesar las solicitudes según sea necesario

## Archivos Importantes

- **API Route POST:** `/src/app/api/solicitudes/route.ts` - Guarda las solicitudes
- **API Route GET:** `/src/app/api/solicitudes/route.ts` - Lista las solicitudes (requiere autenticación)
- **Carpeta de Solicitudes:** `/solicitudes/` - Donde se guardan todos los archivos .txt

## Configuración

Para cambiar la contraseña de administración, edita el archivo:
`/src/app/api/solicitudes/route.ts`

Busca la línea:
```typescript
const ADMIN_PASSWORD = "admin2024";
```

Y cambia el valor por tu contraseña deseada.

## Formato de los Archivos .txt

Cada solicitud se guarda con el siguiente formato:

```
========================================
SOLICITUD DE ELIMINACIÓN DE CUENTA
========================================
Aplicación: Venta Sut
Fecha: DD/MM/YYYY HH:MM:SS

DATOS DEL USUARIO:
------------------
Nombre: [Nombre del usuario]
Email: [Email del usuario]
Teléfono: [Teléfono o "No proporcionado"]
Usuario en App: [Usuario en la aplicación]

MOTIVO:
-------
[Motivo proporcionado por el usuario]

========================================
```

## Próximos Pasos Sugeridos

- Agregar capacidad de eliminar solicitudes procesadas
- Agregar filtros de búsqueda en el panel de administración
- Enviar notificaciones por email al recibir una solicitud
- Agregar estadísticas de solicitudes
- Implementar exportación de solicitudes a CSV
