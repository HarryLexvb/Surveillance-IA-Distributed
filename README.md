<div align="center">
  <img src="Images/logo.svg" alt="Surveillance AI Distributed" width="250">
  <h1>Reconocimiento de objetos en videovigilancia y almacenamiento en sistema distribuido</h1>
  <p>Inteligencia artificial, visión por computadora y almacenamiento distribuido para el análisis de videos de vigilancia.</p>
  <p>
    <img src="https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&amp;logoColor=white" alt="Python">
    <img src="https://img.shields.io/badge/React-frontend-149ECA?logo=react&amp;logoColor=white" alt="React">
    <img src="https://img.shields.io/badge/Node.js-22.13%2B-339933?logo=nodedotjs&amp;logoColor=white" alt="Node.js">
    <img src="https://img.shields.io/badge/FastAPI-REST_API-009688?logo=fastapi&amp;logoColor=white" alt="FastAPI">
    <img src="https://img.shields.io/badge/YOLOv8-detection-00A4EF" alt="YOLOv8">
    <img src="https://img.shields.io/badge/Apache_Hive-Big_Data-FDEE21?logo=apachehive&amp;logoColor=black" alt="Apache Hive">
    <img src="https://img.shields.io/badge/AWS-EMR-FF9900" alt="Amazon EMR">
  </p>
  <p>
    <a href="#características-principales">Características</a> ·
    <a href="#requisitos-previos">Requisitos</a> ·
    <a href="#guía-de-instalación">Instalación</a> ·
    <a href="#uso">Uso</a> ·
    <a href="#arquitectura">Arquitectura</a> ·
    <a href="#estado-de-las-pruebas">Pruebas</a> ·
    <a href="#tutorial-original-recorrido-de-las-capturas">Tutorial</a>
  </p>
</div>

## Descripción general

Este proyecto integra inteligencia artificial con almacenamiento distribuido para videovigilancia. Utiliza YOLO para la detección de objetos y algoritmos para extraer características.

Los datos se gestionan en un clúster con Hive sobre HDFS, permitiendo búsquedas de objetos similares.

Incluye una plataforma web y una API REST para análisis y visualización.

> [!CAUTION]
> El historial anterior de este repositorio contenía malware que se ejecutaba al iniciar la API, el backend o `npm start` / `npm run build`. Esta versión parte de un historial nuevo. Si clonaste o ejecutaste la versión anterior, no la vuelvas a abrir, revisa el equipo y revoca o cambia desde un dispositivo confiable las credenciales que pudieran haberse visto comprometidas, incluyendo GitHub, AWS, OpenAI, claves SSH y credenciales relacionadas con billeteras.

## Tabla de contenidos

- [Características principales](#características-principales)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Requisitos previos](#requisitos-previos)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Guía de instalación](#guía-de-instalación)
- [Uso](#uso)
- [Arquitectura](#arquitectura)
- [Seguridad y límites](#seguridad-y-límites)
- [Datos de ejemplo](#datos-de-ejemplo)
- [Estado de las pruebas](#estado-de-las-pruebas)
- [Tutorial original](#tutorial-original-recorrido-de-las-capturas)
- [Contribuidores, autoría y licencia](#contribuidores-autoría-y-licencia)

## Características principales

| Característica | Descripción |
| --- | --- |
| Detección de objetos | Identificación de objetos y extracción de características clave en los videos mediante modelos de inteligencia artificial como YOLO. |
| Almacenamiento distribuido | Gestión de grandes volúmenes de datos estructurados utilizando Hive sobre HDFS en un clúster distribuido. |
| Plataforma web | Interfaz para cargar videos, analizar objetos detectados y gestionar los resultados del análisis. |
| Integración API | Acceso programático para consultar y gestionar datos mediante una API RESTful en el clúster. |

## Tecnologías utilizadas

| Área | Tecnologías |
| --- | --- |
| Frontend | React, Vite |
| Backend | Node.js, Express |
| API REST | FastAPI, Uvicorn, Pydantic |
| Inteligencia artificial | Ultralytics YOLOv8, OpenAI |
| Visión por computadora | OpenCV |
| Procesamiento numérico | NumPy |
| Almacenamiento distribuido | Apache Hadoop, HDFS |
| Consultas distribuidas | Apache Hive |
| Conexión con Hive | PyHive, Thrift |
| Infraestructura | Amazon EMR |
| Configuración | python-dotenv, variables de entorno |
| Pruebas | pytest y pruebas de JavaScript |

## Requisitos previos

- Node.js 22.13 o superior dentro de la serie 22, o Node.js 24 en adelante.
- Python 3.10 o superior para la API.
- Python 3.12 o superior para el análisis de video.
- Un clúster Amazon EMR con Hive sobre HDFS.

### Dependencias de la API

Las dependencias están definidas en:

```text
API_cluster/requirements.txt
```

Incluyen:

- FastAPI.
- Uvicorn.
- Pydantic.
- PyHive.
- Thrift.

### Dependencias del análisis de video

Las dependencias están definidas en:

```text
web_platform/backend/python/requirements.txt
```

Estas dependencias también se utilizan en `AI_cluster/`.

Incluyen:

- OpenAI.
- python-dotenv.
- OpenCV.
- NumPy.
- Ultralytics YOLO, bajo licencia AGPL-3.0.

## Estructura del proyecto

```text
Surveillance-IA-Distributed/
│
├── AI_cluster/
├── API_cluster/
│   ├── main.py
│   └── app/
├── data_cluster/
│   ├── data_sd/
│   ├── querys.sql
│   └── deploy_hive.py
├── web_platform/
│   ├── src/
│   └── backend/
├── tests/
└── Images/
    ├── logo.svg
    └── originals/
```

| Directorio | Descripción |
| --- | --- |
| `AI_cluster/` | Scripts de detección mediante YOLO, análisis de movimiento, LLM y generadores de CSV y SQL. |
| `API_cluster/` | API FastAPI que consulta Hive mediante `main.py` y el directorio `app/`. |
| `data_cluster/` | Datos sintéticos en `data_sd/`, consultas en `querys.sql` y despliegue mediante `deploy_hive.py`. |
| `web_platform/` | Frontend React con Vite en `src/` y backend Express en `backend/`. |
| `tests/` | Pruebas de la API y de regresión contra los cargadores retirados. |
| `Images/` | Logo, capturas actuales y capturas históricas del proyecto. |

## Guía de instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/HarryLexvb/Surveillance-IA-Distributed.git
cd Surveillance-IA-Distributed
```

### 2. Crear el clúster en AWS

Crea un clúster de Amazon EMR con Hive y HDFS.

> [!IMPORTANT]
> No abras los puertos de Hive (`10000`) ni de la API (`1234`) a Internet.

#### Herramientas y aplicaciones

![Herramientas y aplicaciones del clúster Amazon EMR](Images/NameApplications.png)

#### Configuración del clúster

![Configuración del clúster Amazon EMR](Images/Clusterconfiguration.png)

#### Roles y permisos

![Configuración de roles IAM](Images/IdentityAccessManagement.png)

### 3. Subir la API y los datos al nodo maestro

```bash
scp -i "<ruta_a_tu_llave.pem>" -r API_cluster data_cluster "<usuario>@<host>:<ruta_destino>"
```

Sustituye los valores entre `< >` por los correspondientes a tu infraestructura.

### 4. Instalar la API

Desde el nodo maestro, accede al directorio correspondiente:

```bash
cd API_cluster
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

### 5. Crear las tablas en Hive

Revisa las rutas de `LOAD DATA` en:

```text
data_cluster/querys.sql
```

Ejecuta el archivo desde la CLI de Hive:

```sql
source /home/ec2-user/data_cluster/querys.sql;
```

Ajusta la ruta según la ubicación real del archivo en el nodo maestro.

### 6. Iniciar la API

La API escucha por defecto en:

```text
127.0.0.1:1234
```

Las variables de configuración se leen del entorno y se encuentran documentadas en:

```text
API_cluster/.env.example
```

La API no carga automáticamente archivos `.env`.

Para iniciar el servicio:

```bash
./start.sh
```

La forma recomendada de utilizar la API desde otro equipo es establecer un túnel SSH sin abrir los puertos:

```bash
ssh -i "<ruta_a_tu_llave.pem>" -L 1234:127.0.0.1:1234 "<usuario>@<host>"
```

Para exponer la API en la red se exige configurar:

| Variable | Descripción |
| --- | --- |
| `API_HOST` | Dirección de escucha de la API. |
| `API_KEY` | Clave de al menos 32 caracteres aleatorios. |
| `SSL_CERTFILE` | Archivo del certificado TLS. |
| `SSL_KEYFILE` | Archivo de la clave privada TLS. |
| `API_ALLOWED_HOSTS` | Nombres de host públicos permitidos. |

Sin `API_KEY`, únicamente se atienden conexiones de loopback.

Si se configura un proxy inverso delante de la API, debe definirse siempre `API_KEY`, ya que detrás del proxy todos los clientes pueden parecer locales.

### 7. Levantar la plataforma web

#### Configurar el backend

Copia el archivo:

```text
web_platform/backend/.env.example
```

a:

```text
web_platform/backend/.env
```

Configura las variables:

- `API_URL`: utiliza HTTPS, o HTTP únicamente para loopback.
- `API_KEY`: cuando la API requiera autenticación.

#### Configurar el motor de análisis

Copia el archivo:

```text
web_platform/backend/python/.env.example
```

a:

```text
web_platform/backend/python/.env
```

Agrega la variable:

```text
OPENAI_API_KEY
```

#### Instalar las dependencias

```bash
cd web_platform
python -m pip install -r backend/python/requirements.txt
npm ci --ignore-scripts
```

#### Iniciar el backend

Abre una terminal y ejecuta:

```bash
npm run server
```

El backend escucha en:

```text
http://127.0.0.1:5000
```

#### Iniciar el frontend

Abre otra terminal y ejecuta:

```bash
npm start
```

El frontend estará disponible en:

[http://127.0.0.1:3000](http://127.0.0.1:3000)

El backend únicamente escucha en loopback y no debe publicarse directamente en la red.

> [!NOTE]
> El análisis envía un fotograma del video a OpenAI. La primera ejecución de Ultralytics descarga el modelo `yolov8x-seg.pt` desde Internet.

## Uso

> [!NOTE]
> Las capturas de esta sección son ilustrativas: se generaron utilizando la interfaz real en un entorno local, un video y detecciones sintéticas, con el análisis y la API simulados. No son resultados de YOLO, OpenAI ni Hive.

Este sistema permite a los usuarios cargar videos de vigilancia, procesarlos mediante un modelo de inteligencia artificial para la detección de objetos y características, y realizar consultas sobre estos objetos para búsquedas en una base de datos distribuida.

A continuación, se describe el flujo de uso del sistema a través de la plataforma web.

### 1. Subir un video

Una vez que el sistema esté ejecutándose en [http://127.0.0.1:3000](http://127.0.0.1:3000), se podrá acceder a la plataforma web.

El primer paso consiste en subir un video que será analizado por el sistema.

- Haz clic en el botón azul **Upload Video** para seleccionar el archivo de video desde tu dispositivo local.

![Interfaz para subir un video](Images/1_1_SubirVideo.png)

- Después de seleccionar el archivo, el sistema comenzará a cargar el video. Dependiendo de su tamaño, el proceso puede tardar unos segundos más.
- Una vez que el video se haya cargado exitosamente, aparecerá una alerta en el navegador indicando: **Video uploaded successfully**.
- El video cargado aparecerá en el listado de videos disponibles dentro de la plataforma.

![Video cargado y disponible en el sistema](Images/1_3_VideoEnSistema.png)

### 2. Escanear el video

Después de haber subido el video, el siguiente paso consiste en iniciar el proceso de escaneo para la detección de objetos.

- Haz clic en el botón **Scan Videos** para iniciar el escaneo.

![Botón para iniciar el escaneo de videos](Images/2_1_BotonScan.png)

- El proceso de escaneo comenzará y el texto del botón cambiará a **Scanning...** mientras la inteligencia artificial analiza el video.
- El tiempo de escaneo depende de la duración del video.

![Proceso de escaneo en ejecución](Images/2_2_Escaneando.png)

- Una vez finalizado correctamente el proceso, se mostrará una alerta en el navegador indicando: **Scanning completed successfully**.

### 3. Resultados del escaneo de la IA

Tras completar el escaneo, los resultados de la detección de objetos estarán disponibles en la interfaz de usuario.

En la sección **Scan Results** se lista el identificador de cada video procesado.

![Información de los resultados del escaneo](Images/3_1_InformacionEscaneoIA.png)

Además, en la sección **Make your Request**, aparecerá una nueva fila en la tabla con botones interactivos que permiten configurar consultas basadas en los objetos y atributos detectados.

![Información del escaneo en la tabla de consultas](Images/3_1_InformacionEscaneoTabla.png)

### 4. Visualización de la tabla general

La plataforma mantiene una tabla general que muestra información clave de cada video procesado.

Esta tabla tiene tres columnas:

| Columna | Descripción |
| --- | --- |
| Video Name | Nombre del video subido. |
| Environment Type | Entorno donde se detectaron los objetos, por ejemplo, plaza o estacionamiento. |
| Objects Detected | Objetos detectados junto con sus características, como objeto, color y proximidad. |

Al hacer clic en el botón **Segundo X** de cualquier fila, se desplegará una ventana con información detallada de los objetos detectados en ese segundo específico, incluyendo sus características y proximidad.

#### Vista general

![Tabla general de información del video](Images/4_1_InformacionTABLA.png)

#### Vista detallada

![Información detallada de los objetos detectados](Images/4_2_InformacionTABLA.png)

### 5. Realizar consultas

Los usuarios pueden realizar consultas sobre los objetos detectados en los videos subidos, filtrando por diferentes criterios.

Los elementos de la tabla, como **Environment Type** y **Objects Detected**, son botones interactivos que pueden activarse o desactivarse para configurar las consultas.

Existen tres tipos de consultas.

#### Consulta tipo 1: filtro por entorno

Realiza una consulta filtrando únicamente por **Environment Type**.

Selecciona el tipo de entorno y presiona el botón **Make Query** para iniciar la búsqueda.

![Consulta filtrada por tipo de entorno](Images/5_1_ConsultaTIPO1.png)

#### Consulta tipo 2: filtro por objetos y características

Realiza una consulta seleccionando objetos y sus características detectadas en **Objects Detected**.

Puedes escoger entre:

- Solo el objeto.
- Objeto y color.
- Objeto, color y proximidad.

Luego, presiona el botón **Make Query**.

![Consulta por objetos y características](Images/5_2_ConsultaTIPO2.png)

#### Consulta tipo 3: objeto prioritario

Realiza una consulta priorizando un objeto específico.

Selecciona el objeto y haz clic en el botón **Priority Object**.

Esta consulta prioriza los resultados según la frecuencia de aparición del objeto seleccionado.

![Consulta mediante objeto prioritario](Images/5_3_ConsultaTIPO3.png)

#### Ejecutar la consulta

Después de configurar la consulta, presiona el botón **Make Query** para ejecutarla.

![Envío de la consulta configurada](Images/5_4_SendQuery.png)

### 6. Resultados de la consulta

Una vez realizada la consulta, los resultados se mostrarán en la sección **Search Results**.

Aquí se presentarán los videos que coinciden con los criterios de búsqueda especificados.

![Resultados de la consulta](Images/6_1_ResultadConsulta.png)

## Arquitectura

### Arquitectura general del sistema

```mermaid
flowchart TD
    U["Navegador: React — 127.0.0.1:3000"]
    B["Backend Express — 127.0.0.1:5000"]
    S["Análisis: movimiento, YOLO y LLM"]
    D[("Resultados locales")]
    A["API FastAPI en el nodo maestro"]
    H[("Hive sobre HDFS")]

    U --> B
    B --> S
    S --> D
    B -->|"HTTPS o túnel SSH"| A
    A --> H
```

### Flujo de funcionamiento

1. Los videos subidos desde el navegador se procesan en el backend: se buscan los segundos con mayor movimiento, YOLO detecta objetos y un LLM describe el escenario.
2. Las consultas viajan a la API del clúster, que las ejecuta en Hive.
3. Existen tres tipos de consultas:
   - Por escenario.
   - Por objeto, con color y proximidad opcionales.
   - Por prioridad, ordenada por número de apariciones.

### Formato de las consultas

![Formato de las consultas y respuestas](Images/miro3.png)

Los datos no se cargan automáticamente en Hive.

Los generadores de `AI_cluster/` producen los archivos CSV que posteriormente deben subirse al clúster.

## Seguridad y límites

### Controles de seguridad y procesamiento

| Control | Valor |
| --- | --- |
| Video por subida | Un archivo `.mp4`, `.mov` o `.avi`. |
| Tamaño máximo por video | 100 MB mediante `MAX_UPLOAD_MB`. |
| Nombre del archivo | Generado por el servidor. |
| Videos almacenados | 20 mediante `MAX_STORED_VIDEOS`. |
| Subidas simultáneas | 2. |
| Escaneos simultáneos | 1. |
| Tiempo máximo de escaneo | 600 segundos. |
| Tamaño del cuerpo de la API | 4 KB. |
| Consultas simultáneas | 4. |
| Máximo de filas | 1000. |
| Consultas | Parámetros de PyHive y listas de valores permitidos. |

### Riesgos pendientes

- El navegador puede no reproducir la vista previa de algunos archivos `.avi` y `.mov`, dependiendo de su códec.
- El backend web no dispone de usuarios ni contraseñas. Cualquier programa ejecutado en tu equipo puede utilizarlo.
- La conexión a Hive no tiene un tiempo máximo propio. Una consulta bloqueada ocupa uno de los cuatro cupos disponibles.
- La conexión a Hive no utiliza TLS ni contraseña. Debe mantenerse dentro del nodo maestro.
- Solo se fijan las dependencias directas de Python. Las dependencias indirectas pueden cambiar entre instalaciones.

### Avisos de seguridad de dependencias

La revisión original documenta el siguiente aviso:

- `Pillow 13.0.0`, dependencia de Ultralytics, presenta el aviso `CVE-2026-137940`, descrito en esa revisión como un aviso sin versión corregida.
- Según el aviso documentado, `ImageMath` puede provocar el cierre del proceso al dividir imágenes manipuladas.
- Este proyecto no utiliza `ImageMath`.

La vigencia del aviso y la disponibilidad de una versión corregida deben verificarse antes de un despliegue real.

## Datos de ejemplo

Los archivos disponibles en:

```text
data_cluster/data_sd/
```

son sintéticos y únicamente muestran el formato de los datos.

El proyecto original utilizó videos de un conjunto de datos de terceros cuyo acuerdo de uso no permite redistribuirlos.

Por este motivo, no se incluyen:

- Videos originales.
- Fotogramas originales.
- Resultados derivados de ese conjunto de datos.

## Estado de las pruebas

El proyecto incluye pruebas automatizadas sin conexiones de red hacia servicios externos, utilizando Hive, la API y el proceso de análisis simulados.

> [!IMPORTANT]
> Que las pruebas pasen no demuestra que el sistema funcione correctamente contra los servicios reales.

### Pruebas de Python

Desde la carpeta raíz:

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r API_cluster/requirements-dev.txt
python -m pytest tests
```

### Pruebas de JavaScript

```bash
cd web_platform
npm ci --ignore-scripts
```

Ejecuta las comprobaciones:

```bash
npm run lint
npm run test:server
npm test
npm run build
```

### Pruebas del análisis de video

El archivo:

```text
tests/test_video_pipeline.py
```

ejecuta el análisis utilizando:

- Un video sintético.
- YOLO simulado.
- OpenAI simulado.

Esta prueba se omite cuando no están instaladas las dependencias de video.

### Alcance de la verificación

En esta ronda no se validaron:

| Componente | Estado |
| --- | --- |
| Amazon EMR | No validado. |
| Hive real | No validado. |
| OpenAI | No validado. |
| API remota | No validada. |
| Análisis de video con YOLO real | No validado. |

## Tutorial original: recorrido de las capturas

Estas imágenes conservan el tutorial visual del proyecto original.

Las capturas nuevas se encuentran en:

```text
Images/
```

Las capturas originales se conservan en:

```text
Images/originals/
```

Esto permite comparar ambas versiones.

Las capturas históricas muestran el flujo y la configuración de aquella versión. Utiliza las instrucciones actuales de instalación y seguridad para ejecutar el código reconstruido.

### 1. Preparar el clúster de Amazon EMR

Primero se elegían el nombre del clúster y las aplicaciones Hadoop y Hive.

Después se definían los grupos de instancias y, por último, los roles de servicio e instancia que permiten a EMR acceder a recursos de AWS.

#### Selección de aplicaciones

![Selección del nombre y las aplicaciones de EMR](Images/originals/NameApplications.png)

#### Configuración de instancias

![Configuración de los grupos de instancias](Images/originals/Clusterconfiguration.png)

#### Configuración de roles

![Selección de roles IAM para EMR](Images/originals/IdentityAccessManagement.png)

### 2. Iniciar la API y comprobar Hive

La captura de terminal muestra el arranque de Uvicorn y la disponibilidad de la API.

> [!WARNING]
> Esta es una captura histórica. En ella aparece `0.0.0.0:1234`. La configuración actual se documenta en la guía de instalación y utiliza `127.0.0.1` por defecto. No abras el puerto de Hive ni el de la API a Internet.

![Arranque histórico de la API desde la terminal](Images/originals/api_run.png)

La siguiente captura muestra una consulta `SELECT` ejecutada desde Hive y las filas devueltas por la tabla `objects`.

![Consulta histórica de ejemplo en Hive](Images/originals/hive.png)

### 3. Cargar un video

En la interfaz se selecciona el archivo utilizando **Upload Video**.

La segunda captura muestra la confirmación de carga y la tercera, el video en la lista de elementos disponibles para analizar.

#### Selección del archivo

![Pantalla para seleccionar un video](Images/originals/1_1_SubirVideo.png)

#### Confirmación de carga

![Confirmación de carga completada](Images/originals/1_2_SubidaExitoas.png)

#### Video disponible

![Video disponible en la plataforma](Images/originals/1_3_VideoEnSistema.png)

### 4. Ejecutar el escaneo

Se inicia el análisis utilizando **Scan Videos**.

La interfaz indica que el trabajo está en curso y, al terminar, muestra la confirmación de finalización.

#### Inicio del escaneo

![Botón para iniciar el escaneo](Images/originals/2_1_BotonScan.png)

#### Procesamiento en ejecución

![Escaneo en progreso](Images/originals/2_2_Escaneando.png)

#### Finalización del análisis

![Confirmación histórica de escaneo finalizado](Images/originals/2_3_EscaneoExitoso.png)

### 5. Revisar detecciones y detalles

Después del escaneo, la sección de resultados identifica los videos procesados.

La tabla general presenta el entorno y los objetos detectados.

Al abrir el detalle, se consulta la información asociada a un segundo del video.

#### Resultados del escaneo

![Resultados del escaneo](Images/originals/3_1_InformacionEscaneoIA.png)

#### Tabla de solicitudes

![Fila del video en la tabla de solicitudes](Images/originals/3_1_InformacionEscaneoTabla.png)

#### Vista general

![Vista general de la información detectada](Images/originals/4_1_InformacionTABLA.png)

#### Detalle de los objetos

![Detalle de los objetos detectados](Images/originals/4_2_InformacionTABLA.png)

### 6. Construir y enviar consultas

El tutorial original presenta tres formas de filtrar resultados:

- Por tipo de entorno.
- Por objeto y sus atributos.
- Dando prioridad a un objeto.

Después se envía la selección utilizando **Make Query**.

#### Consulta por tipo de entorno

![Consulta filtrada por tipo de entorno](Images/originals/5_1_ConsultaTIPO1.png)

#### Consulta por objeto y atributos

![Consulta filtrada por objeto y atributos](Images/originals/5_2_ConsultaTIPO2.png)

#### Consulta por objeto prioritario

![Consulta con un objeto prioritario](Images/originals/5_3_ConsultaTIPO3.png)

#### Envío de la consulta

![Envío de la consulta](Images/originals/5_4_SendQuery.png)

### 7. Leer los resultados y los diagramas de diseño

La interfaz lista los videos que coinciden con la consulta.

![Resultados de la consulta](Images/originals/6_1_ResultadConsulta.png)

Los diagramas originales complementan el tutorial.

#### Diagrama de componentes y flujo

El archivo `miro1.png` resume la interacción entre el frontend, el backend, el análisis y el almacenamiento.

![Diagrama original de componentes y flujo](Images/originals/miro1.png)

#### Diagrama del análisis de video

El archivo `miro2.png` ilustra el flujo de extracción y etiquetado.

![Diagrama original del análisis de video](Images/originals/miro2.png)

#### Diagrama de consultas y respuestas

El archivo `miro3.png` muestra el formato de las consultas y respuestas.

![Diagrama original del formato de consultas](Images/originals/miro3.png)

#### Logo original

El logo original también se conserva como referencia visual.

La interfaz actual utiliza el archivo SVG ubicado en `Images/logo.svg`.

<p align="center">
  <img src="Images/originals/logo.jpg" alt="Logo original del proyecto" width="300">
</p>

## Contribuidores, autoría y licencia

### Proyecto original

Proyecto desarrollado en equipo como parte del curso de Big Data.

Repositorio original:

[angel452/Surveillance-IA-distributed](https://github.com/angel452/Surveillance-IA-distributed)

### Contribuidores

| Integrante | Perfil de GitHub |
| --- | --- |
| Brigham-CG | [@Brigham-CG](https://github.com/Brigham-CG) |
| angel452 | [@angel452](https://github.com/angel452) |
| Gabriel-Manchego | [@Gabriel-Manchego](https://github.com/Gabriel-Manchego) |
| HarryLexvb | [@HarryLexvb](https://github.com/HarryLexvb) |

### Licencia

El repositorio no declara una licencia de software.

Los derechos siguen perteneciendo a sus respectivos autores y no se concede permiso de reutilización mediante este README.

Las dependencias, los modelos y otros componentes de terceros conservan sus respectivas condiciones de licencia.
