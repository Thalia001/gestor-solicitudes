# Sistema de Gestión de Solicitudes Internas 

Esta solución consiste en un panel de control empresarial en tiempo real para gestionar requerimientos internos, categorizarlos por nivel de prioridad, filtrar por estados operacionales y visualizar métricas clave mediante un Dashboard dinámico de indicadores.

---

## Decisiones Técnicas y Arquitectura

- **Frontend (React + TypeScript):** Se implementó un enfoque fuertemente tipado (`Strict Mode`) separando las responsabilidades por características (`Feature-Based Architecture`). Toda la lógica de fetching, mutaciones de estado y sincronización con la API se abstrajo en un Custom Hook (`useSolicitudes`).
- **Endpoints REST Semánticos Completo:** Se añadieron y mapearon de manera independiente las acciones conforme a los requerimientos explícitos de la pauta técnica:
  - `PUT /api/v1/solicitudes/{id}` para la edición y actualización completa de un formulario.
  - `PATCH /api/v1/solicitudes/{id}` para la mutación parcial y específica de la prioridad de una solicitud.
- **Diseño Visual (Tailwind CSS v4):** Se optó por una interfaz limpia basada en clases de utilidad, siguiendo pautas de diseño UX/UI modernas (sombras suaves, tipografías legibles y micro-interacciones responsivas) eliminando hojas de estilo globales redundantes.
- **Backend Mock (Node.js + JSON Server):** Se configuró una API REST que expone endpoints semánticos, gestionando persistencia de datos local e interceptando las peticiones mediante middlewares personalizados para inyectar automáticamente metadatos como IDs únicos y marcas de tiempo.
- **Pruebas (Vitest + React Testing Library):** Cobertura automatizada sobre componentes de presentación y estados del Dashboard emulando el comportamiento del entorno mediante `jsdom`.

---

## Supuestos Asumidos

1. Se asume que el backend mock corre de manera local por defecto en el puerto `5000` y el cliente frontend en el puerto `5173`.
2. Las transiciones de estado de las solicitudes (ej. PENDIENTE -> EN REVISION) son instantáneas en memoria y se persisten en el archivo `db.json`.
3. Para la ejecución en entornos Docker multiplataforma (Windows/Linux/macOS), las peticiones se configuran mediante variables o redes puente con el fin de evitar conflictos de resolución con `localhost`.

---

## Instrucciones de Instalación y Ejecución con Docker

La solución está completamente contenedorizada para desplegarse de manera automática en **Windows (Docker Desktop), Linux o macOS** mediante un único comando.

### Requisitos Previos
- Tener instalado Docker y Docker Desktop activo.

### Despliegue Automatizado
1. Abre tu terminal en la raíz principal del proyecto (`GESTOR-SOLICITUDES-PERIFERIA`).
2. Ejecuta el siguiente comando para compilar e iniciar los servicios:
   ```bash
   docker-compose up --build
   ```
3. Una vez finalizado el proceso:
  - Accede al Panel de Control (Frontend) en: http://localhost:5173
  - Accede al Servidor Mock (Backend) en: http://localhost:5000/api/v1/solicitudes

### Despliegue Automatizado

Para apagar de forma segura los servicios liberando los puertos e interfaces de red asignadas, ejecuta: docker-compose down

### Ejecución de Pruebas Automatizadas (Línea de Comandos)

Las pruebas unitarias y de aserción estructural de la interfaz se ejecutan de manera aislada utilizando el motor nativo de Vitest.

1. Abre una terminal nueva y dirígete a la carpeta del frontend: cd frontend
2. Ejecuta la suite de pruebas automatizadas desde la línea de comandos: npm run test

### Evidencias de Propuesta Visual y Ejecución Estructurada

A continuación se adjuntan las capturas reales que avalan el correcto funcionamiento visual, técnico y operacional del ecosistema adjunto:
1. Interfaz Principal del Panel (Frontend desde Docker)
2. Formulario Reactivo y Modal Interactivo
3. Endpoint de Consumo de Datos (Backend JSON REST)
4. Sustento de Pruebas Unitarias Exitosas en Consola (Vitest)

#### Interfaz Principal del Panel


<img src="../evidencias/evidencia-dashboard.png" alt="Interfaz principal del panel de solicitudes" width="800" />

#### Formulario Reactivo y Modal Interactivo

<img src="../evidencias/evidencia-modal.png" alt="Formulario reactivo y modal interactivo" width="800" />

#### Endpoint de Consumo de Datos

<img src="../evidencias/evidencias-api.png" alt="Endpoint de consumo de datos del backend" width="800" />

#### Pruebas Unitarias Exitosas

<img src="../evidencias/prueba-unitaria-exitosa.png" alt="Pruebas unitarias exitosas en consola" width="800" />
