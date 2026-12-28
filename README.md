# Reconocimiento de objetos en videovigilancia y almacenamiento en sistema distribuido

![Surveillance AI Distributed](Images/logo.svg)

Este proyecto integra inteligencia artificial con almacenamiento distribuido para videovigilancia. Utiliza YOLO para detección de objetos y algoritmos para extraer características. Los datos se gestionan en un clúster con Hive sobre HDFS, permitiendo búsquedas eficientes de objetos similares. Incluye una plataforma web y una API REST para análisis y visualización.

> **Aviso de seguridad.** El historial anterior de este repositorio contenia malware que se ejecutaba al
> iniciar la API, el backend o `npm start` / `npm run build`. Esta version parte de un historial nuevo. Si
> clonaste o ejecutaste la version anterior: no la vuelvas a abrir, revisa el equipo y cambia las
> credenciales que hubiera en el (GitHub, AWS, OpenAI, claves SSH, billeteras).

## Tabla de Contenidos

1. [Características Principales](#características-principales)
2. [Requisitos Previos](#requisitos-previos)
3. [Estructura del Proyecto](#estructura-del-proyecto)
4. [Guía de Instalación](#guía-de-instalación)
5. [Uso](#uso)
6. [Arquitectura](#arquitectura)
7. [Seguridad y limites](#seguridad-y-limites)
8. [Datos de ejemplo](#datos-de-ejemplo)
9. [Estado de las pruebas](#estado-de-las-pruebas)
10. [Contribuidores, autoria y licencia](#contribuidores-autoria-y-licencia)


## Características Principales
- Detección precisa: Identificación de objetos y extracción de características clave en los videos mediante modelos de IA como YOLO.
- Almacenamiento escalable: Gestión eficiente de grandes volúmenes de datos estructurados utilizando Hive sobre HDFS en un clúster distribuido.
- Plataforma web intuitiva: Interfaz para cargar videos, analizar objetos detectados y gestionar resultados de análisis.
- Integración API: Acceso programático para consultar y gestionar datos a través de una API RESTful en el cluster.

## Requisitos Previos

- Node.js 22.13 o superior (serie 22) o 24 en adelante. Python 3.10 o superior para la API y 3.12 o superior
  para el analisis de video.
- API (`API_cluster/requirements.txt`): FastAPI, Uvicorn, Pydantic, PyHive, Thrift.
- Analisis de video (`web_platform/backend/python/requirements.txt`, tambien para `AI_cluster/`): OpenAI,
  python-dotenv, OpenCV, NumPy, Ultralytics YOLO (licencia AGPL-3.0).
- Un cluster Amazon EMR con Hive sobre HDFS.

## Estructura del Proyecto

- `AI_cluster/`: scripts de deteccion (YOLO, movimiento, LLM) y generadores de CSV y SQL.
- `API_cluster/`: API FastAPI que consulta Hive (`main.py`, `app/`).
- `data_cluster/`: datos sinteticos (`data_sd/`), `querys.sql` y `deploy_hive.py`.
- `web_platform/`: frontend React con Vite (`src/`) y backend Express (`backend/`).
- `tests/`: pruebas de la API y de regresion contra los cargadores retirados.

## Guia de Instalacion

### 1. Clonar el repositorio

```bash
git clone https://github.com/HarryLexvb/Surveillance-IA-Distributed.git
```

### 2. Crear el cluster en AWS

Crea un cluster de Amazon EMR con Hive y HDFS. No abras los puertos de Hive (10000) ni de la API (1234)
a Internet.

![Herramientas](Images/NameApplications.png)
![Configuracion de cluster](Images/Clusterconfiguration.png)
![Roles](Images/IdentityAccessManagement.png)

### 3. Subir la API y los datos al nodo maestro

```bash
scp -i "<ruta_a_tu_llave.pem>" -r API_cluster data_cluster <usuario>@<host>:<ruta_destino>
```

### 4. Instalar la API

```bash
cd API_cluster
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
```

### 5. Crear las tablas en Hive

Revisa las rutas de `LOAD DATA` en `data_cluster/querys.sql` y ejecutalo desde la CLI de Hive:

```sql
source /home/ec2-user/data_cluster/querys.sql;
```

### 6. Iniciar la API

La API escucha en `127.0.0.1:1234`. Las variables se leen del entorno (lista en `API_cluster/.env.example`;
la API no carga archivos `.env`).

```bash
./start.sh
```

La forma recomendada de usarla desde otro equipo es un tunel SSH, sin abrir puertos:

```bash
ssh -i "<ruta_a_tu_llave.pem>" -L 1234:127.0.0.1:1234 <usuario>@<host>
```

Para exponerla en la red se exigen `API_HOST`, `API_KEY` (32 caracteres aleatorios o mas), `SSL_CERTFILE`,
`SSL_KEYFILE` y agregar el nombre publico a `API_ALLOWED_HOSTS`. Sin `API_KEY` solo se atiende a loopback.
Si pones un proxy inverso delante, define siempre `API_KEY`: detras del proxy todo cliente parece local.

### 7. Levantar la plataforma web

1. Copia `web_platform/backend/.env.example` a `web_platform/backend/.env` y ajusta `API_URL`
   (https, o http solo para loopback) y `API_KEY` si la API la exige.
2. Copia `web_platform/backend/python/.env.example` a `.env` en la misma carpeta y agrega `OPENAI_API_KEY`.
3. Instala las dependencias:

   ```bash
   cd web_platform
   pip install -r backend/python/requirements.txt
   npm ci --ignore-scripts
   ```

4. En una terminal `npm run server` (backend en `127.0.0.1:5000`) y en otra `npm start` (frontend en
   `127.0.0.1:3000`). El backend solo escucha en loopback y no se debe publicar en la red.

El analisis envia un frame del video a OpenAI. La primera ejecucion de Ultralytics descarga el modelo
`yolov8x-seg.pt` desde Internet.

## Uso
> Las capturas son **ilustrativas**: se generaron con la interfaz real en local, un video y detecciones
> sinteticas, y el analisis y la API **simulados**. No son resultados de YOLO, OpenAI ni Hive.

Este sistema permite a los usuarios cargar videos de vigilancia, procesarlos mediante un modelo de Inteligencia Artificial para la detección de objetos y características, y luego realizar consultas sobre estos objetos para búsquedas en una base de datos distribuida. A continuación se describe el flujo de uso del sistema a través de la plataforma web.

### 1. Subir un Video
Una vez que el sistema esté corriendo (http://127.0.0.1:3000), se accederá a la plataforma web. El primer paso es subir un video que será analizado por el sistema. Para ello:
- Haga clic en el botón azul con el texto "Upload Video" para seleccionar el archivo de video desde su dispositivo local.

![1_1_SubirVideo](Images/1_1_SubirVideo.png)

- Después de seleccionar el archivo, el sistema comenzará a cargar el video. Dependiendo del tamaño del video, el proceso puede tardar unos segundos mas.

- Una vez que el video haya sido cargado exitosamente, aparecerá una alerta en el navegador indicando: "Video uploaded successfully".

- El video cargado aparecerá en el listado de videos disponibles dentro de la plataforma.

![1_1_SubirVideo](Images/1_3_VideoEnSistema.png)

### 2. Escanear el Video
Después de haber subido el video, el siguiente paso es iniciar el proceso de escaneo para la detección de objetos en el video. Para ello:

- Haga clic en el botón "Scan Videos" para iniciar el escaneo del video.

![1_1_SubirVideo](Images/2_1_BotonScan.png)

- El proceso de escaneo comenzará, y el texto del botón cambiará a "Scanning..." mientras la IA analiza el video. El tiempo de escaneo depende de la longitud del video.

![1_1_SubirVideo](Images/2_2_Escaneando.png)

- Una vez que el proceso de escaneo haya finalizado, se mostrará una alerta en el navegador indicando: "Scanning completed successfully".

### 3. Resultados del Escaneo de la IA
Tras completar el escaneo, los resultados de la detección de objetos por parte de la IA estarán disponibles en la interfaz de usuario. En la sección "Scan Results" se lista el identificador de cada video procesado.

![1_1_SubirVideo](Images/3_1_InformacionEscaneoIA.png)

- Además, en la sección "Make your Request", aparecerá una nueva fila en la tabla con botones interactivos que permiten configurar consultas basadas en los objetos y atributos detectados.

![1_1_SubirVideo](Images/3_1_InformacionEscaneoTabla.png)

### 4. Visualización de la Tabla General
La plataforma mantiene una tabla general que muestra información clave de cada video procesado. Esta tabla tiene tres columnas:
1. Video Name: El nombre del video subido.
2. Environment Type: El entorno donde se detectaron los objetos (por ejemplo, "plaza", "estacionamiento", etc).
3. Objects Detected: Los objetos detectados en el video, junto con sus características como objeto, color y proximidad.

Al hacer clic en el botón "Segundo X" de cualquier fila, se desplegará una ventana con información detallada de los objetos detectados en ese segundo especificado, incluyendo las características y la proximidad de los mismos.

![1_1_SubirVideo](Images/4_1_InformacionTABLA.png)

![1_1_SubirVideo](Images/4_2_InformacionTABLA.png)

### 5. Realizar Consultas
Los usuarios pueden realizar consultas sobre los objetos detectados en los videos subidos, filtrando por diferentes criterios. Los elementos de la tabla, como Environment Type y Objects Detected, son botones interactivos que se pueden activar o desactivar para configurar las consultas.

Existen tres tipos de consultas que pueden realizarse:

- Consulta Tipo 1: Realice una consulta filtrando solo por el Environment Type. Seleccione el tipo de entorno y presione el botón "Make Query" para iniciar la búsqueda.

![1_1_SubirVideo](Images/5_1_ConsultaTIPO1.png)

- Consulta Tipo 2: Realice una consulta seleccionando objetos y sus características detectadas en Objects Detected. Puede escoger entre:
  - Solo el objeto.
  - Objeto y color.
  - Objeto, color y proximidad.

Luego, presione el botón "Make Query".

![1_1_SubirVideo](Images/5_2_ConsultaTIPO2.png)

- Consulta Tipo 3: Realice una consulta priorizando un objeto específico. Para ello, seleccione el Objeto y haga clic en el botón "Priority Object". Esta consulta buscará el objeto seleccionando aquellos que aparezcan con mayor frecuencia, otorgándoles prioridad en los resultados.

![1_1_SubirVideo](Images/5_3_ConsultaTIPO3.png)

- Después de configurar la consulta, presione el botón "Make Query" para ejecutarla.

![1_1_SubirVideo](Images/5_4_SendQuery.png)

### 6. Resultados de la Consulta

Una vez realizada la consulta, los resultados se mostrarán en la sección "Search Results". Aquí se presentarán los videos que coinciden con los criterios de búsqueda especificados.

![1_1_SubirVideo](Images/6_1_ResultadConsulta.png)


## Arquitectura

```mermaid
flowchart LR
    U[Navegador: React 127.0.0.1:3000] --> B[Backend Express 127.0.0.1:5000]
    B --> S[Analisis: movimiento, YOLO y LLM]
    S --> D[(Resultados locales)]
    B -->|HTTPS o tunel SSH| A[API FastAPI en el nodo maestro]
    A --> H[(Hive sobre HDFS)]
```

1. Los videos subidos desde el navegador se procesan en el backend: se buscan los segundos con mas
   movimiento, YOLO detecta objetos y un LLM describe el escenario.
2. Las consultas viajan a la API del cluster, que las ejecuta en Hive.
3. Hay tres tipos de consulta: por escenario; por objeto (con color y proximidad opcionales); y por
   prioridad, ordenada por numero de apariciones.

![Formato de las consultas](Images/miro3.png)

Los datos no se cargan solos en Hive: los generadores de `AI_cluster/` producen los CSV que se suben al cluster.

## Seguridad y limites

| Control | Valor |
| --- | --- |
| Video por subida | un archivo `.mp4`, `.mov` o `.avi`, 100 MB (`MAX_UPLOAD_MB`), nombre generado por el servidor |
| Videos almacenados | 20 (`MAX_STORED_VIDEOS`) |
| Subidas y escaneos simultaneos | 2 subidas, 1 escaneo, con maximo de 600 s |
| API | cuerpo de 4 KB, 4 consultas simultaneas, 1000 filas |
| Consultas | parametros de PyHive y listas de valores permitidos |

Riesgos pendientes:

- El navegador puede no reproducir la vista previa de algunos `.avi` y `.mov`, segun su codec.
- El backend web no tiene usuarios ni contrasenas: cualquier programa de tu equipo puede usarlo.
- La conexion a Hive no tiene tiempo maximo propio; una consulta colgada ocupa uno de los 4 cupos.
- La conexion a Hive no usa TLS ni contrasena: mantenla dentro del nodo maestro.
- `Pillow 13.0.0` (dependencia de Ultralytics) tiene el aviso CVE-2026-137940 sin version corregida:
  `ImageMath` puede cerrar el proceso al dividir imagenes manipuladas. Este proyecto no usa `ImageMath`.
- Solo se fijan las dependencias directas de Python; las indirectas pueden cambiar entre instalaciones.

## Datos de ejemplo

Los archivos de `data_cluster/data_sd/` son **sinteticos** y solo muestran el formato. El proyecto original
uso videos de un conjunto de datos de terceros cuyo acuerdo de uso no permite redistribuirlo, por eso no se
incluyen videos, fotogramas ni resultados derivados.

## Estado de las pruebas

Pruebas automaticas sin red hacia servicios externos, con Hive, la API y el proceso de analisis simulados.
Que pasen **no** demuestra que el sistema funcione contra servicios reales.

```bash
python -m venv .venv && . .venv/bin/activate
pip install -r API_cluster/requirements-dev.txt
python -m pytest tests
cd web_platform && npm ci --ignore-scripts
npm run lint && npm run test:server && npm test && npm run build
```

`tests/test_video_pipeline.py` ejecuta el analisis con un video sintetico y YOLO y OpenAI simulados; se
omite si no estan instaladas las dependencias de video.

En esta ronda **no** se validaron AWS EMR, un Hive real, OpenAI, la API remota ni el analisis de video con
el modelo YOLO real.

## Contribuidores, autoria y licencia

Proyecto de equipo del curso de Big Data. Repositorio original:
[angel452/Surveillance-IA-distributed](https://github.com/angel452/Surveillance-IA-distributed).

- [Brigham-CG](https://github.com/Brigham-CG)
- [angel452](https://github.com/angel452)
- [Gabriel-Manchego](https://github.com/Gabriel-Manchego)
- [HarryLexvb](https://github.com/HarryLexvb)

El repositorio no declara una licencia: los derechos siguen siendo de sus autores y no se concede permiso
de reutilizacion.


## Capturas e imágenes originales preservadas

Conservé las imágenes originales del proyecto junto a las capturas actualizadas. La captura original de arranque de la API desde terminal está aquí:

![Original API terminal startup](Images/originals/api_run.png)

Archivos originales:

- [`1_1_SubirVideo.png`](Images/originals/1_1_SubirVideo.png)
- [`1_2_SubidaExitoas.png`](Images/originals/1_2_SubidaExitoas.png)
- [`1_3_VideoEnSistema.png`](Images/originals/1_3_VideoEnSistema.png)
- [`2_1_BotonScan.png`](Images/originals/2_1_BotonScan.png)
- [`2_2_Escaneando.png`](Images/originals/2_2_Escaneando.png)
- [`2_3_EscaneoExitoso.png`](Images/originals/2_3_EscaneoExitoso.png)
- [`3_1_InformacionEscaneoIA.png`](Images/originals/3_1_InformacionEscaneoIA.png)
- [`3_1_InformacionEscaneoTabla.png`](Images/originals/3_1_InformacionEscaneoTabla.png)
- [`4_1_InformacionTABLA.png`](Images/originals/4_1_InformacionTABLA.png)
- [`4_2_InformacionTABLA.png`](Images/originals/4_2_InformacionTABLA.png)
- [`5_1_ConsultaTIPO1.png`](Images/originals/5_1_ConsultaTIPO1.png)
- [`5_2_ConsultaTIPO2.png`](Images/originals/5_2_ConsultaTIPO2.png)
- [`5_3_ConsultaTIPO3.png`](Images/originals/5_3_ConsultaTIPO3.png)
- [`5_4_SendQuery.png`](Images/originals/5_4_SendQuery.png)
- [`6_1_ResultadConsulta.png`](Images/originals/6_1_ResultadConsulta.png)
- [`api_run.png`](Images/originals/api_run.png)
- [`Clusterconfiguration.png`](Images/originals/Clusterconfiguration.png)
- [`hive.png`](Images/originals/hive.png)
- [`IdentityAccessManagement.png`](Images/originals/IdentityAccessManagement.png)
- [`logo.jpg`](Images/originals/logo.jpg)
- [`miro1.png`](Images/originals/miro1.png)
- [`miro2.png`](Images/originals/miro2.png)
- [`miro3.png`](Images/originals/miro3.png)
- [`NameApplications.png`](Images/originals/NameApplications.png)
