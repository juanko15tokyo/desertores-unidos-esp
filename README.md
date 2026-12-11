# Desertores Unidos ESP · Web oficial

Sitio del club de fútbol virtual competitivo **Desertores Unidos ESP** (Clubes Pro, FC 27).
*El rugido nos une.*

🌐 **Web:** https://desertores-unidos-esp.vercel.app/

## Cómo funciona

- Es una web estática servida por **Vercel** (conectado a este repositorio). No hay backend.
- Todos los datos (partidos, rendimiento, convocatoria, plantel, bono y redes) están en **`datos.json`**.
- El **panel de administración** (entrada privada en **/admin**, no está enlazada en la web) edita esos datos y los guarda en `datos.json` con un commit, a través de la API de GitHub.
- Después de cada guardado, Vercel vuelve a publicar la web sola en **menos de 1 minuto**.

## Crear el token para el panel (una sola vez)

1. GitHub → foto de perfil → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. **Repository access:** *Only select repositories* → `desertores-unidos-esp`.
3. **Permissions → Repository permissions → Contents:** *Read and write*. No hace falta ningún otro permiso.
4. Pon una fecha de vencimiento (por ejemplo 90 días) y copia el token (`github_pat_…`).
5. Entra a **https://desertores-unidos-esp.vercel.app/admin**, pega el token y toca **Entrar**. Marca *Mantener la sesión* solo en tu propio celular o PC.

El token se guarda únicamente en el navegador donde lo pegas y nunca se sube al repositorio. Si lo pierdes o sospechas que alguien lo vio, bórralo en GitHub y crea uno nuevo.

**Para dar acceso a otro administrador:** agrégalo como colaborador del repositorio y que cree su propio token con los mismos pasos.

## Archivos

| Archivo | Para qué |
|---|---|
| `index.html` | La web completa y el panel |
| `datos.json` | Los datos del club (los edita el panel) |
| `img/` | Escudo, logo, fotos, camiseta e imagen para compartir |

## Editar a mano

También puedes editar `datos.json` directamente en GitHub (ícono del lápiz). Las horas van en **hora de Perú** y las fechas en formato `AAAA-MM-DD`.
