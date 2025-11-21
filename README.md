# Prueba tecnica otic

Orquestación de servicios frontend y backend para generar una aplicación demo de productos y categorias.

# Alcances
- No está configurado ningún tipo de variable de entorno para levantar diferentes tipos de ambientes.
- No está propuesto un requerimiento para indicar el rating y count de un producto. Por lo cual, se decide usar valores aleatorios al momento de crear un producto.
- No está especificado el tipo de filtro para filtrar productos por titulo y categoria, se implementó a nivel de frontend.
- Dada las limitaciones y alcances de lo planteado en el ejercicio, se decide realizar implementaciones basicas con bajo acople de componentes, con el objetivo de promover mantenibilidad para la adición de nuevos requerimientos.

## Ejecución

`docker-compose up --build -d`

## Estructura del proyecto

>

    |-- backend
        |-- src
            |-- controllers
            |-- middlewares
            |-- repository
            |-- routes
            |-- utils
    |-- frontend
        |-- src
            |-- components
            |-- hooks
            |-- redux
            |-- views
                |-- components
                |-- pages
>
