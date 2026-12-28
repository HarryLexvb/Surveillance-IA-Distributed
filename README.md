<div align="center">
  <img src="Images/logo.svg" alt="Surveillance AI Distributed" width="220">
  <h1>Surveillance AI Distributed</h1>
  <p>Sistema de reconocimiento de objetos en videos de vigilancia mediante inteligencia artificial y almacenamiento distribuido.</p>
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
    <a href="#características">Características</a> ·
    <a href="#capturas-de-pantalla">Capturas</a> ·
    <a href="#instalación">Instalación</a> ·
    <a href="#uso">Uso</a> ·
    <a href="#arquitectura">Arquitectura</a> ·
    <a href="#pruebas">Pruebas</a> ·
    <a href="#seguridad-y-límites">Seguridad</a> ·
    <a href="#contribuidores">Contribuidores</a>
  </p>
</div>

Surveillance AI Distributed es un proyecto que integra inteligencia artificial, procesamiento de video y almacenamiento distribuido para el análisis de objetos presentes en videos de vigilancia.

El sistema utiliza YOLO para la detección de objetos, algoritmos de análisis de movimiento y modelos de lenguaje para generar descripciones del entorno.

La información estructurada puede almacenarse y consultarse mediante Apache Hive sobre HDFS en un clúster de Amazon EMR.

El proyecto incluye una plataforma web desarrollada con React, un backend Express y una API REST desarrollada con FastAPI.

> [!CAUTION]
> El historial anterior del repositorio contenía código malicioso que se ejecutaba al iniciar la API, el backend o los comandos `npm start` y `npm run build`. La versión actual parte de un historial nuevo. No abras ni ejecutes clones anteriores. Si ejecutaste la versión afectada, revisa el equipo y revoca o rota las credenciales que pudieran haber quedado expuestas desde un dispositivo confiable.

> [!WARNING]
> Las pruebas de la versión actual utilizan servicios y respuestas simuladas. No se ha validado nuevamente el flujo completo contra Amazon EMR, Hive, OpenAI ni el modelo YOLO real.

## Características

| Funcionalidad | Descripción |
| --- | --- |
| Análisis de video | Procesamiento de videos mediante algoritmos de detección de movimiento. |
| Detección de objetos | Identificación de objetos mediante YOLOv8. |
| Extracción de características | Obtención de atributos como categoría, color y proximidad. |
| Análisis del entorno | Generación de descripciones mediante un modelo de lenguaje. |
| Plataforma web | Interfaz para cargar videos, revisar detecciones y configurar consultas. |
| Consultas estructuradas | Búsqueda por entorno, objeto, atributos y prioridad de objetos. |
| Almacenamiento distribuido | Gestión y consulta de datos mediante Apache Hive sobre HDFS. |
| API REST | Acceso programático a las operaciones de consulta. |
| Integración con AWS | Arquitectura diseñada para un clúster Amazon EMR. |
| Validación de entradas | Restricciones sobre archivos, solicitudes y parámetros de consulta. |

El sistema permite consultar información estructurada sobre objetos y escenarios sin depender exclusivamente de la revisión manual de los videos.

## Capturas de pantalla

Las siguientes capturas se generaron utilizando la interfaz real en un entorno local, con videos y detecciones sintéticas y servicios de análisis y API simulados.

**No representan resultados reales obtenidos de YOLO, OpenAI o Hive.**

### Carga de videos

<table>
  <tr>
    <th width="50%">Selección de archivo</th>
    <th width="50%">Video disponible</th>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="Images/1_1_SubirVideo.png" alt="Interfaz de carga de videos" width="100%">
    </td>
    <td width="50%" align="center">
      <img src="Images/1_3_VideoEnSistema.png" alt="Listado de videos disponibles" width="100%">
    </td>
  </tr>
</table>

### Análisis de video

<table>
  <tr>
    <th width="50%">Inicio del escaneo</th>
    <th width="50%">Escaneo en progreso</th>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="Images/2_1_BotonScan.png" alt="Botón para iniciar el análisis" width="100%">
    </td>
    <td width="50%" align="center">
      <img src="Images/2_2_Escaneando.png" alt="Proceso de análisis simulado" width="100%">
    </td>
  </tr>
</table>

### Resultados del análisis

<table>
  <tr>
    <th width="50%">Resultados del escaneo</th>
    <th width="50%">Información estructurada</th>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="Images/3_1_InformacionEscaneoIA.png" alt="Resultados sintéticos del análisis" width="100%">
    </td>
    <td width="50%" align="center">
      <img src="Images/3_1_InformacionEscaneoTabla.png" alt="Tabla de información detectada" width="100%">
    </td>
  </tr>
</table>

### Visualización de objetos

<table>
  <tr>
    <th width="50%">Tabla general</th>
    <th width="50%">Detalle de objetos</th>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="Images/4_1_InformacionTABLA.png" alt="Tabla general de objetos detectados" width="100%">
    </td>
    <td width="50%" align="center">
      <img src="Images/4_2_InformacionTABLA.png" alt="Detalle de objetos y atributos" width="100%">
    </td>
  </tr>
</table>

### Resultados de una consulta

<p align="center">
  <img src="Images/6_1_ResultadConsulta.png" alt="Resultados simulados de una consulta" width="100%">
</p>

El recorrido completo de las capturas originales se encuentra en el [tutorial histórico](#tutorial-histórico).

## Tecnologías

| Componente | Tecnología |
| --- | --- |
| Frontend | React, Vite |
| Backend web | Node.js, Express |
| API REST | Python, FastAPI, Uvicorn |
| Validación de datos | Pydantic |
| Detección de objetos | Ultralytics YOLOv8 |
| Procesamiento de video | OpenCV |
| Procesamiento numérico | NumPy |
| Análisis mediante LLM | OpenAI API |
| Almacenamiento distribuido | Apache Hadoop, HDFS |
| Consultas de datos | Apache Hive |
| Conexión con Hive | PyHive, Thrift |
| Infraestructura | Amazon EMR |
| Configuración | Variables de entorno, python-dotenv |
| Pruebas de Python | pytest |
| Gestión de dependencias frontend | npm |

## Instalación

### Requisitos previos

- Git.
- Node.js 22.13 o superior dentro de la serie 22, o Node.js 24 en adelante.
- Python 3.10 o superior para la API FastAPI.
- Python 3.12 o superior para el análisis de video.
- Un clúster Amazon EMR con Hive y HDFS para las consultas distribuidas.
- Acceso SSH autorizado al nodo maestro.
- Una clave de OpenAI para las operaciones de análisis que utilizan el modelo de lenguaje.

Las dependencias de Python se encuentran en:

| Archivo | Propósito |
| --- | --- |
| `API_cluster/requirements.txt` | Dependencias de la API FastAPI. |
| `API_cluster/requirements-dev.txt` | Dependencias de desarrollo y pruebas de la API. |
| `web_platform/backend/python/requirements.txt` | Dependencias del análisis de video. |

Las dependencias de análisis de video también se utilizan en `AI_cluster/`.

### 1. Clonar el repositorio

```bash
git clone https://github.com/HarryLexvb/Surveillance-IA-Distributed.git
cd Surveillance-IA-Distributed
```

Utiliza únicamente la versión reconstruida del repositorio. No reutilices un clon anterior afectado por el incidente de seguridad.

### 2. Configurar el clúster Amazon EMR

Crea un clúster Amazon EMR con Apache Hive y HDFS.

<details>
  <summary><strong>Ver capturas ilustrativas de la configuración del clúster</strong></summary>

  ### Aplicaciones del clúster

  ![Selección de aplicaciones para Amazon EMR](Images/NameApplications.png)

  ### Configuración de instancias

  ![Configuración del clúster Amazon EMR](Images/Clusterconfiguration.png)

  ### Roles y permisos

  ![Configuración de roles y permisos IAM](Images/IdentityAccessManagement.png)

</details>

> [!IMPORTANT]
> No expongas directamente a Internet el puerto de Hive (`10000`) ni el puerto de la API (`1234`).

### 3. Transferir la API y los datos al nodo maestro

Desde la carpeta raíz del repositorio, utiliza SCP:

```bash
scp -i "<ruta_a_tu_llave.pem>" -r API_cluster data_cluster "<usuario>@<host>:<ruta_destino>"
```

Sustituye los valores entre `< >` por los datos correspondientes a tu infraestructura.

### 4. Instalar las dependencias de la API

Desde la ubicación correspondiente en el nodo maestro:

```bash
cd API_cluster
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

### 5. Crear las tablas en Hive

Revisa las rutas utilizadas en las instrucciones `LOAD DATA` del archivo:

```text
data_cluster/querys.sql
```

Ejecuta el archivo desde la CLI de Hive, ajustando la ruta a la ubicación real:

```sql
source /home/ec2-user/data_cluster/querys.sql;
```

Los datos generados por `AI_cluster/` deben transferirse y cargarse explícitamente en el clúster.

El análisis de video no realiza automáticamente esta carga en Hive.

### 6. Iniciar la API

Desde `API_cluster/`:

```bash
./start.sh
```

La API escucha por defecto en:

```text
127.0.0.1:1234
```

La configuración se obtiene de las variables de entorno documentadas en:

```text
API_cluster/.env.example
```

La API no carga automáticamente archivos `.env`.

### 7. Acceder a la API mediante SSH

La opción recomendada para acceder desde otro equipo es utilizar un túnel SSH:

```bash
ssh -i "<ruta_a_tu_llave.pem>" -L 1234:127.0.0.1:1234 "<usuario>@<host>"
```

Esto permite acceder desde el equipo local sin publicar directamente el puerto de la API en Internet.

Para configuraciones de red distintas de loopback, la aplicación exige las siguientes variables:

| Variable | Propósito |
| --- | --- |
| `API_HOST` | Dirección de escucha de la API. |
| `API_KEY` | Clave de autenticación de al menos 32 caracteres aleatorios. |
| `SSL_CERTFILE` | Archivo del certificado TLS. |
| `SSL_KEYFILE` | Archivo de la clave privada TLS. |
| `API_ALLOWED_HOSTS` | Nombres de host permitidos. |

Sin `API_KEY`, la API únicamente atiende solicitudes locales.

Si se utiliza un proxy inverso, debe configurarse siempre `API_KEY`, ya que las conexiones recibidas desde el proxy pueden parecer locales.

### 8. Configurar la plataforma web

Configura los siguientes archivos a partir de sus respectivas plantillas:

| Archivo | Configuración |
| --- | --- |
| `web_platform/backend/.env` | URL de la API y credenciales de acceso, si son necesarias. |
| `web_platform/backend/python/.env` | Credenciales para el análisis mediante OpenAI. |

El archivo de configuración del backend contiene, entre otras, las siguientes variables:

```text
API_URL
API_KEY
```

Utiliza HTTPS para conexiones remotas. HTTP debe limitarse a conexiones locales.

El motor de análisis utiliza la variable:

```text
OPENAI_API_KEY
```

No incluyas credenciales reales en el repositorio.

### 9. Instalar las dependencias de la plataforma web

Desde la carpeta raíz del repositorio:

```bash
cd web_platform
```

Con un entorno Python 3.12 adecuado para el análisis de video:

```bash
python -m pip install -r backend/python/requirements.txt
```

Instala las dependencias de Node.js:

```bash
npm ci --ignore-scripts
```

### 10. Ejecutar la plataforma web

En una primera terminal, desde `web_platform/`, inicia el backend:

```bash
npm run server
```

El backend escucha en:

```text
http://127.0.0.1:5000
```

En una segunda terminal, inicia el frontend:

```bash
npm start
```

Abre la plataforma web:

[http://127.0.0.1:3000](http://127.0.0.1:3000)

El backend Express está diseñado para ejecución local y no debe publicarse directamente en la red.

> [!NOTE]
> La primera ejecución de Ultralytics descarga el modelo `yolov8x-seg.pt`. El análisis mediante OpenAI envía un fotograma del video al proveedor externo.

## Uso

### 1. Cargar un video

Desde la plataforma web:

1. Selecciona **Upload Video**.
2. Elige un archivo de video.
3. Espera la finalización de la carga.
4. Comprueba que el video aparezca en la lista de archivos disponibles.

### 2. Ejecutar el análisis

Selecciona **Scan Videos** para iniciar el procesamiento.

Durante el análisis, la interfaz muestra el estado **Scanning...**.

Cuando el proceso termina correctamente, la interfaz presenta la confirmación correspondiente.

### 3. Revisar las detecciones

La sección **Scan Results** muestra los videos procesados.

La tabla de información presenta:

| Campo | Descripción |
| --- | --- |
| Video Name | Nombre del video analizado. |
| Environment Type | Tipo de entorno identificado. |
| Objects Detected | Objetos y características asociadas. |

Los detalles de las detecciones permiten consultar la información correspondiente a determinados segundos del video.

### 4. Configurar una consulta

La sección **Make your Request** permite seleccionar diferentes criterios de búsqueda.

<details>
  <summary><strong>Consulta por tipo de entorno</strong></summary>

  Permite seleccionar un tipo de entorno como criterio de consulta.

  ![Consulta por tipo de entorno](Images/5_1_ConsultaTIPO1.png)

</details>

<details>
  <summary><strong>Consulta por objetos y atributos</strong></summary>

  Permite seleccionar objetos y atributos disponibles, como color y proximidad.

  ![Consulta por objeto y atributos](Images/5_2_ConsultaTIPO2.png)

</details>

<details>
  <summary><strong>Consulta por objeto prioritario</strong></summary>

  Permite seleccionar un objeto prioritario y ordenar los resultados según su número de apariciones.

  ![Consulta por objeto prioritario](Images/5_3_ConsultaTIPO3.png)

</details>

Después de configurar los criterios, selecciona **Make Query**.

![Envío de una consulta](Images/5_4_SendQuery.png)

### 5. Consultar los resultados

La sección **Search Results** presenta los videos que coinciden con los criterios de búsqueda proporcionados.

Los datos mostrados en las capturas de este README son sintéticos o históricos, según la sección correspondiente.

## Arquitectura

El proyecto utiliza una arquitectura que separa la interfaz web, el procesamiento de video, la API REST y la infraestructura de almacenamiento distribuido.

### Arquitectura general

```mermaid
flowchart TD
    User["Usuario"]
    Frontend["Frontend React / Vite"]
    Backend["Backend Express"]
    Analysis["Motor de análisis de video"]
    Motion["Detección de movimiento"]
    YOLO["YOLOv8"]
    LLM["OpenAI API"]
    Local[("Resultados locales")]
    API["API REST FastAPI"]
    Hive["Apache Hive"]
    HDFS[("Hadoop HDFS")]
    EMR["Amazon EMR"]

    User --> Frontend
    Frontend --> Backend

    Backend --> Analysis
    Analysis --> Motion
    Analysis --> YOLO
    Analysis --> LLM
    Analysis --> Local

    Backend -->|"HTTPS o túnel SSH"| API

    API --> Hive
    Hive --> HDFS

    EMR -.-> Hive
    EMR -.-> HDFS
```

### Componentes principales

| Componente | Responsabilidad |
| --- | --- |
| Frontend React | Carga de videos, visualización de información y configuración de consultas. |
| Backend Express | Gestión de archivos, ejecución del análisis y comunicación con la API. |
| Motor de análisis | Procesamiento de video, detección de movimiento y extracción de características. |
| YOLOv8 | Detección de objetos. |
| OpenAI API | Generación de descripciones del escenario. |
| FastAPI | Validación y ejecución de consultas sobre Hive. |
| Apache Hive | Consulta de información estructurada. |
| HDFS | Almacenamiento distribuido de datos. |
| Amazon EMR | Infraestructura para los servicios de Big Data. |

### Flujo de procesamiento

```mermaid
flowchart TD
    A["Video de entrada"]
    B["Carga y validación"]
    C["Análisis de movimiento"]
    D["Detección de objetos"]
    E["Extracción de atributos"]
    F["Descripción del entorno"]
    G["Resultados estructurados"]
    H["Visualización en la plataforma"]

    A --> B
    B --> C
    C --> D
    D --> E
    C --> F
    E --> G
    F --> G
    G --> H
```

Los resultados del análisis se mantienen localmente.

Los scripts de `AI_cluster/` generan los archivos CSV destinados a su posterior transferencia y carga en Hive.

### Arquitectura de consultas

```mermaid
flowchart LR
    A["Plataforma web"]
    B["Backend Express"]
    C["API FastAPI"]
    D["Validación de parámetros"]
    E["Apache Hive"]
    F["Resultados"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> C
```

El sistema contempla consultas por entorno, por objetos y atributos, y por prioridad de objetos.

<p align="center">
  <img src="Images/miro3.png" alt="Formato de las consultas y respuestas" width="100%">
</p>

## Estructura del proyecto

```text
Surveillance-IA-Distributed/
│
├── AI_cluster/
│   ├── Scripts de detección de objetos
│   ├── Análisis de movimiento
│   ├── Integración con modelos de lenguaje
│   └── Generadores de CSV y SQL
│
├── API_cluster/
│   ├── main.py
│   ├── app/
│   ├── start.sh
│   ├── requirements.txt
│   └── requirements-dev.txt
│
├── data_cluster/
│   ├── data_sd/
│   ├── querys.sql
│   └── deploy_hive.py
│
├── web_platform/
│   ├── src/
│   └── backend/
│       └── python/
│
├── tests/
│   └── Pruebas automatizadas
│
└── Images/
    ├── logo.svg
    ├── Capturas actuales
    └── originals/
        └── Capturas históricas
```

Las descripciones del árbol representan las responsabilidades de los directorios, no necesariamente nombres de archivos individuales.

## Pruebas

El proyecto incluye pruebas automatizadas de Python y JavaScript, además de pruebas de regresión relacionadas con los cargadores maliciosos retirados.

Las pruebas utilizan servicios simulados y no realizan conexiones hacia los servicios externos reales.

### Pruebas de Python

Desde la carpeta raíz:

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r API_cluster/requirements-dev.txt
python -m pytest tests
```

### Instalación de dependencias frontend y backend

```bash
cd web_platform
npm ci --ignore-scripts
```

### Análisis estático

```bash
npm run lint
```

### Pruebas del backend

```bash
npm run test:server
```

### Pruebas de la plataforma web

```bash
npm test
```

### Compilación

```bash
npm run build
```

### Pruebas del procesamiento de video

El archivo:

```text
tests/test_video_pipeline.py
```

ejecuta el procesamiento de un video sintético utilizando YOLO y OpenAI simulados.

Esta prueba se omite cuando las dependencias necesarias para el análisis de video no están instaladas.

### Estado de verificación

| Componente | Alcance documentado |
| --- | --- |
| Pruebas de la API | Servicios y respuestas simuladas. |
| Pruebas del backend | Ejecución local y simulada. |
| Pruebas del procesamiento de video | Videos y detecciones sintéticas. |
| Amazon EMR | No validado en la versión actual. |
| Apache Hive real | No validado en la versión actual. |
| OpenAI real | No validado en la versión actual. |
| YOLO real | No validado en la versión actual. |
| API remota | No validada en la versión actual. |

La ejecución satisfactoria de las pruebas automatizadas no demuestra que el sistema completo funcione correctamente contra servicios reales.

## Seguridad y límites

### Controles de procesamiento

| Control | Valor documentado |
| --- | --- |
| Formatos de video | `.mp4`, `.mov`, `.avi` |
| Archivos por subida | 1 |
| Tamaño máximo por video | 100 MB |
| Variable de tamaño máximo | `MAX_UPLOAD_MB` |
| Videos almacenados | 20 |
| Variable de almacenamiento | `MAX_STORED_VIDEOS` |
| Subidas simultáneas | 2 |
| Escaneos simultáneos | 1 |
| Tiempo máximo de escaneo | 600 segundos |
| Tamaño máximo del cuerpo de la API | 4 KB |
| Consultas simultáneas | 4 |
| Máximo de filas devueltas | 1000 |

Los archivos cargados utilizan nombres generados por el servidor.

Las consultas utilizan parámetros de PyHive y listas de valores permitidos.

### Seguridad de red

| Servicio | Configuración documentada |
| --- | --- |
| Frontend React | `127.0.0.1:3000` |
| Backend Express | `127.0.0.1:5000` |
| API FastAPI | `127.0.0.1:1234` por defecto |
| Hive | Mantener dentro del nodo maestro. |

La conexión a Hive no utiliza TLS ni contraseña.

El backend Express no dispone de un sistema de autenticación de usuarios. Otros programas ejecutados en el mismo equipo pueden acceder al servicio local.

Por estas razones, el sistema no debe considerarse una plataforma pública multiusuario lista para producción.

### Gestión de credenciales

- No incluir claves API, claves SSH o credenciales de AWS en el repositorio.
- Mantener las credenciales fuera del frontend.
- No publicar archivos `.env` con valores reales.
- Utilizar únicamente credenciales autorizadas para acceder a los servicios correspondientes.

### Privacidad de los videos

El procesamiento puede involucrar imágenes de personas, vehículos y otros elementos presentes en los videos.

El análisis mediante OpenAI envía un fotograma al proveedor externo.

Antes de procesar videos reales:

- Comprueba que dispones de autorización para utilizar el material.
- Revisa los requisitos de privacidad aplicables.
- Restringe el acceso a videos y resultados.
- Evita publicar imágenes o información personal sin autorización.
- Define criterios adecuados de conservación de los datos.

### Limitaciones conocidas

- Algunos archivos `.avi` y `.mov` pueden no reproducirse en el navegador debido a sus códecs.
- El backend web no dispone de autenticación individual.
- La conexión a Hive no tiene un tiempo máximo de ejecución propio.
- Una consulta bloqueada puede ocupar uno de los cuatro cupos disponibles.
- No se ha validado nuevamente el despliegue contra servicios reales.
- Las dependencias indirectas de Python no están completamente fijadas y pueden variar entre instalaciones.
- La transferencia y carga de los datos en Hive requieren operaciones explícitas.

### Aviso sobre dependencias

El estado de seguridad documentado en la revisión original incluye un aviso para `Pillow 13.0.0`, dependencia de Ultralytics, identificado como `CVE-2026-137940`.

El aviso descrito afecta a operaciones de `ImageMath` con imágenes manipuladas. El proyecto no utiliza directamente `ImageMath`.

La disponibilidad de una versión corregida y la vigencia del aviso deben comprobarse antes de una distribución o despliegue real.

## Datos de ejemplo

Los archivos disponibles en:

```text
data_cluster/data_sd/
```

contienen exclusivamente datos sintéticos destinados a demostrar el formato de la información.

El conjunto de videos utilizado en el proyecto académico original pertenece a terceros y está sujeto a condiciones que no permiten su redistribución.

Por ese motivo, el repositorio no incluye:

- Videos originales del conjunto de datos.
- Fotogramas originales.
- Resultados derivados de ese conjunto de datos.

Las capturas de la versión reconstruida utilizan información sintética.

## Tutorial histórico

Esta sección conserva el recorrido visual del proyecto académico original.

Las capturas históricas se encuentran en:

```text
Images/originals/
```

Estas imágenes documentan el diseño y funcionamiento de aquella versión. No deben utilizarse como instrucciones de instalación o seguridad de la versión actual.

<details>
  <summary><strong>1. Configuración del clúster Amazon EMR</strong></summary>

  ### Aplicaciones del clúster

  ![Selección histórica de aplicaciones EMR](Images/originals/NameApplications.png)

  ### Configuración de instancias

  ![Configuración histórica del clúster](Images/originals/Clusterconfiguration.png)

  ### Roles IAM

  ![Configuración histórica de roles IAM](Images/originals/IdentityAccessManagement.png)

</details>

<details>
  <summary><strong>2. Ejecución de la API y consultas Hive</strong></summary>

  La versión original mostraba la API escuchando en `0.0.0.0:1234`.

  Esta configuración histórica no corresponde a la configuración segura actual, que utiliza `127.0.0.1` por defecto.

  ![Arranque histórico de Uvicorn](Images/originals/api_run.png)

  ![Consulta histórica en Apache Hive](Images/originals/hive.png)

</details>

<details>
  <summary><strong>3. Carga de videos</strong></summary>

  ![Selección de un video](Images/originals/1_1_SubirVideo.png)

  ![Confirmación histórica de carga](Images/originals/1_2_SubidaExitoas.png)

  ![Video disponible en la plataforma](Images/originals/1_3_VideoEnSistema.png)

</details>

<details>
  <summary><strong>4. Análisis y escaneo</strong></summary>

  ![Inicio del escaneo](Images/originals/2_1_BotonScan.png)

  ![Escaneo en progreso](Images/originals/2_2_Escaneando.png)

  ![Confirmación histórica de escaneo](Images/originals/2_3_EscaneoExitoso.png)

</details>

<details>
  <summary><strong>5. Detecciones y visualización de resultados</strong></summary>

  ![Resultados históricos del análisis](Images/originals/3_1_InformacionEscaneoIA.png)

  ![Información estructurada del video](Images/originals/3_1_InformacionEscaneoTabla.png)

  ![Tabla general de información](Images/originals/4_1_InformacionTABLA.png)

  ![Detalle de los objetos detectados](Images/originals/4_2_InformacionTABLA.png)

</details>

<details>
  <summary><strong>6. Configuración y ejecución de consultas</strong></summary>

  ![Consulta histórica por entorno](Images/originals/5_1_ConsultaTIPO1.png)

  ![Consulta histórica por objetos](Images/originals/5_2_ConsultaTIPO2.png)

  ![Consulta histórica por objeto prioritario](Images/originals/5_3_ConsultaTIPO3.png)

  ![Envío histórico de consulta](Images/originals/5_4_SendQuery.png)

</details>

<details>
  <summary><strong>7. Resultados históricos</strong></summary>

  ![Resultados históricos de una consulta](Images/originals/6_1_ResultadConsulta.png)

</details>

<details>
  <summary><strong>8. Diagramas originales del proyecto</strong></summary>

  ### Arquitectura general

  ![Diagrama original de componentes](Images/originals/miro1.png)

  ### Procesamiento del video

  ![Diagrama original del análisis de video](Images/originals/miro2.png)

  ### Formato de las consultas

  ![Diagrama original de consultas y respuestas](Images/originals/miro3.png)

</details>

<details>
  <summary><strong>9. Logo original</strong></summary>

  <p align="center">
    <img src="Images/originals/logo.jpg" alt="Logo histórico del proyecto" width="300">
  </p>

</details>

## Contribuidores

Este proyecto fue desarrollado en equipo como parte del curso de Big Data.

| Integrante | GitHub |
| --- | --- |
| Brigham | [@Brigham-CG](https://github.com/Brigham-CG) |
| Angel | [@angel452](https://github.com/angel452) |
| Gabriel Manchego | [@Gabriel-Manchego](https://github.com/Gabriel-Manchego) |
| Harold Alejandro Villanueva Borda | [@HarryLexvb](https://github.com/HarryLexvb) |

### Repositorio original

[angel452/Surveillance-IA-distributed](https://github.com/angel452/Surveillance-IA-distributed)

El presente repositorio reconoce la autoría colectiva del proyecto académico original.

## Licencia

El repositorio original no declara una licencia de software.

Los derechos sobre el código original corresponden a sus respectivos autores. No se concede mediante este README una autorización adicional para su reutilización o redistribución.

Las bibliotecas, modelos y demás componentes de terceros conservan sus respectivas licencias.

Ultralytics YOLO se encuentra sujeto a sus correspondientes condiciones de licencia, incluida la licencia AGPL-3.0 indicada en la documentación original.
