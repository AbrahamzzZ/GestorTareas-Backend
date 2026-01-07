#Innstalación y ejecución
- Clonar el repositorio
    git clone https://github.com/AbrahamzzZ/GestorTareas-Backend.git
    cd Backend

- Variables de entorno

    El archivo .env NO se sube al repositorio asi que se debe crear su propio archivo .env basado en .env.example.

- Instalar dependencias
    npm install

- Ejecutar migraciones de Prisma
    npx prisma migrate dev

Este comando creará el archivo dev.db (SQLite) y las tablas necesarias.

- Levantar el servidor en modo desarrollo
    npm run dev


#Endpoints disponibles
Para probar los endpoints, diríjase a la carpeta postman, donde encontrará la colección de Postman con todos los endpoints configurados. Importe la colección en Postman y ejecute las peticiones según corresponda.
