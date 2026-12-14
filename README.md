# Desertores Unidos ESP · Web oficial

Sitio del club de fútbol virtual competitivo **Desertores Unidos ESP** (Clubes Pro, FC 27).
*El rugido nos une.*

🌐 **Web:** https://desertores-unidos-esp.vercel.app/

## Cómo funciona

- La web está publicada en **Vercel**, conectada a este repositorio. Cada cambio de código que se sube aquí se publica solo.
- Los datos del club (partidos, rendimiento, convocatoria, plantel, bono y redes) se guardan en **Vercel Blob** (almacén `desertores-datos`). `datos.json` de este repositorio es solo la copia inicial de respaldo.
- El **panel de administración** está en **/admin** (no está enlazado en la web). Se entra con la contraseña del club y los cambios se ven en la web **al instante**.

## Contraseña del panel

La contraseña vive en Vercel, nunca en el código:

1. Vercel → proyecto **desertores-unidos-esp** → **Settings** → **Environment Variables**.
2. Crea la variable **`ADMIN_PASSWORD`** con tu contraseña (mínimo 8 caracteres; mejor 12 o más, con letras y números). Marca *Production*.
3. Vuelve a publicar el último despliegue (**Deployments** → los tres puntos → **Redeploy**) para que tome la contraseña.

Para **cambiarla**, edita la variable y vuelve a publicar: todas las sesiones abiertas se cierran solas.
Para dar acceso a otro miembro del cuerpo técnico, compártele la contraseña por un canal privado; si deja el club, cámbiala.

## Funciones (carpeta `api/`)

| Ruta | Qué hace |
|---|---|
| `GET /api/datos` | Devuelve los datos actuales del club |
| `POST /api/login` | Verifica la contraseña y abre una sesión (1 día, o 30 si marcas *Mantener la sesión*) |
| `POST /api/guardar` | Guarda los datos (solo con sesión válida) |

## Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | La web completa y el panel |
| `datos.json` | Copia inicial de los datos (respaldo) |
| `api/` | Funciones de Vercel: acceso y guardado |
| `img/` | Escudo, logo, fotos, camiseta e imagen para compartir |

## Editar a mano

Las horas van en **hora de Perú** y las fechas en formato `AAAA-MM-DD`. Lo normal es editar todo desde el panel.
