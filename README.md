# STEAL AN EGG RADAR

Panel inicial para consultar la lista pública de servidores de una experiencia Roblox.

## Requisitos
- Node.js 18 o superior
- Conexión a Internet

## Ejecutar
1. Descomprime el proyecto.
2. Abre una terminal dentro de la carpeta.
3. Ejecuta `npm install`.
4. Ejecuta `npm start`.
5. Abre `http://localhost:3000`.

## Configurar el Place ID
El proyecto usa inicialmente `107778070777162`, que debe verificarse contra la URL oficial de la experiencia antes de publicarlo. Puedes cambiarlo con la variable de entorno `ROBLOX_PLACE_ID`.

## Límites importantes
- El servidor consulta el endpoint público de servidores de Roblox desde el backend para evitar depender de CORS en el navegador.
- Roblox puede cambiar, limitar o bloquear este endpoint. Si ocurre, el panel mostrará un error en lugar de inventar datos.
- Esta API no informa qué huevos, objetos o eventos aparecen dentro de cada servidor.
- No se solicitan contraseñas, cookies `.ROBLOSECURITY` ni claves de cuenta.
- No incluye un botón para unirse automáticamente a servidores.
- Para un radar de huevos real, el desarrollador del juego tendría que publicar esa telemetría mediante una API autorizada.
