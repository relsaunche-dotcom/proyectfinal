# FinovaCorp | Gestión y Salud Financiera Empresarial

## 1. Título del Proyecto y Descripción General

**FinovaCorp** es una plataforma web de administración comercial diseñada para ayudar a las organizaciones a evaluar su salud financiera y tomar decisiones basadas en datos. Centraliza tres necesidades frecuentes: diagnosticar el flujo de caja, controlar la ejecución presupuestaria por departamento y visualizar capacidades de auditoría financiera continua.

La aplicación aborda la dificultad de interpretar hojas de cálculo aisladas y registros presupuestarios dispersos. Mediante cálculos en tiempo real, clasificación automática de desviaciones y filtros interactivos, permite identificar sobregiros, subejecuciones y disponibilidad presupuestaria sin depender de procesos manuales.

Sus funciones principales son:

- Simular ingresos, costos fijos, costos variables y horizontes de proyección.
- Calcular el flujo mensual, el flujo acumulado, el margen operativo y el punto de equilibrio.
- Consultar presupuestos asignados y ejecutados por departamento.
- Filtrar, buscar, ordenar, crear y eliminar registros presupuestarios.
- Clasificar cada registro como **En rango**, **Sobregiro** o **Subejecutado** según una tolerancia configurable.
- Mostrar indicadores visuales de presupuesto, ejecución, saldo disponible y alertas.

> Los datos presupuestarios se administran actualmente en memoria mediante React. Los cambios se conservan mientras la página sigue abierta y se restablecen al recargarla.

## 2. Tecnologías y Librerías Utilizadas

- **HTML5:** estructura semántica generada por React y Next.js.
- **CSS3:** estilos personalizados, variables de tema y diseños responsivos.
- **JavaScript:** lógica interactiva ejecutada en el navegador.
- **TypeScript:** tipado estático de componentes, estados y datos financieros.
- **React 19:** construcción de interfaces mediante componentes y estado reactivo.
- **Next.js 16:** enrutamiento, renderizado, optimización y servidor de desarrollo de la aplicación.
- **Tailwind CSS 4:** sistema de estilos basado en utilidades.
- **shadcn/ui y Base UI:** base visual y componentes accesibles de interfaz.
- **Lucide React:** colección de iconos SVG utilizados en la interfaz.
- **JSON:** configuración de dependencias, TypeScript, shadcn/ui y archivos de proyecto.
- **Vercel Analytics:** medición opcional de analítica en el entorno de producción.
- **pnpm:** administración de paquetes y reproducción de dependencias.

No se utiliza Python/Pandas ni una API externa en esta versión. Los cálculos financieros se realizan directamente en el cliente a partir de datos locales y entradas del usuario.

## 3. Estructura del Repositorio

```text
.
├── app/
│   ├── globals.css         # Estilos globales, tema claro/oscuro y variables visuales
│   ├── layout.tsx          # Estructura raíz, metadatos, fuentes y analítica
│   └── page.tsx            # Composición principal de las secciones de la página
├── components/
│   ├── audit-section.tsx   # Capacidades de auditoría y cumplimiento
│   ├── budget-dashboard.tsx
│   │                       # Tabla, filtros, métricas y acciones presupuestarias
│   ├── financial-simulator.tsx
│   │                       # Controles y resultados del simulador financiero
│   ├── hero.tsx            # Presentación y métricas destacadas
│   ├── login-dialog.tsx    # Componente de acceso de la interfaz
│   ├── new-record-dialog.tsx
│   │                       # Formulario modal para agregar registros presupuestarios
│   ├── site-header.tsx     # Navegación y cambio de tema
│   ├── site-footer.tsx     # Pie de página
│   └── theme-toggle.tsx    # Control para alternar entre modo claro y oscuro
├── components/ui/
│   └── button.tsx          # Componente reutilizable de botón
├── lib/
│   ├── budget.ts           # Datos iniciales y funciones de presupuesto/formato
│   └── utils.ts            # Utilidades compartidas de estilos
├── public/
│   └── *.png, *.svg        # Iconos e imágenes públicas
├── components.json         # Configuración de componentes shadcn/ui
├── next.config.mjs         # Configuración de Next.js
├── package.json            # Dependencias y scripts disponibles
├── pnpm-lock.yaml          # Versiones exactas resueltas por pnpm
├── pnpm-workspace.yaml     # Configuración del workspace
├── postcss.config.mjs      # Procesamiento de Tailwind CSS
├── tsconfig.json           # Opciones del compilador TypeScript
└── README.md               # Documentación del proyecto
```

Este proyecto no usa archivos clásicos `index.html`, `app.js` ni `data.json`: Next.js utiliza `app/page.tsx` como página principal, los componentes React reemplazan al JavaScript separado tradicional y los datos iniciales se encuentran en `lib/budget.ts`.

## 4. Instrucciones de Instalación y Configuración

### Requisitos previos

- Sistema operativo Windows, macOS o Linux.
- Node.js **20.9 o posterior**.
- pnpm **10 o posterior**. Se recomienda usar la versión indicada en `package.json`.
- Git, opcional para clonar el repositorio.
- Navegador moderno compatible con dialog nativo, CSS moderno y JavaScript.

### Ejecución en una estación de trabajo local

1. Abre una terminal en el directorio donde quieras guardar el proyecto.
2. Clona el repositorio:

   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd <NOMBRE_DEL_REPOSITORIO>
   ```

   Si ya descargaste el proyecto, entra directamente en su carpeta:

   ```bash
   cd "C:\rayan proyecto"
   ```

3. Instala pnpm si todavía no está disponible:

   ```bash
   corepack enable
   corepack prepare pnpm@12.3.4 --activate
   ```

4. Instala las dependencias:

   ```bash
   pnpm install
   ```

5. Inicia el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

6. Abre la dirección que muestra la terminal, normalmente:

   ```text
   http://localhost:3000
   ```

### Generación y prueba de una compilación

1. Genera la versión de producción:

   ```bash
   pnpm build
   ```

2. Ejecuta la compilación generada:

   ```bash
   pnpm start
   ```

3. Accede a la aplicación desde `http://localhost:3000`.

### Despliegue en la nube

La opción recomendada es **Vercel**, que ofrece integración directa con Next.js.

1. Sube el repositorio a GitHub, GitLab o Bitbucket.
2. Crea una cuenta o inicia sesión en Vercel.
3. Selecciona **Add New Project** e importa el repositorio.
4. Conserva el framework detectado como **Next.js**.
5. Configura el comando de compilación como:

   ```text
   pnpm build
   ```

6. Desplega el proyecto. No se requieren variables de entorno para el funcionamiento básico.
7. Vercel publicará una URL HTTPS y actualizará automáticamente cada nuevo cambio enviado a la rama configurada.

Si se utiliza otro proveedor de nube, debe admitir aplicaciones Node.js, ejecutar `pnpm install` y exponer el resultado de `pnpm start` en el puerto asignado por el proveedor.

## 5. Guía Rápida de Uso

### Consultar el simulador financiero

1. Abre la aplicación en el navegador.
2. Selecciona **Iniciar Diagnóstico Financiero** en la sección principal.
3. Ajusta los controles de **Ingresos mensuales**, **Costos fijos mensuales**, **Costos variables** y **Horizonte de proyección**.
4. Observa la actualización inmediata de:
   - Flujo de caja mensual.
   - Flujo acumulado.
   - Margen operativo.
   - Punto de equilibrio mensual.
   - Estado financiero: **Saludable**, **Ajustado** o **En riesgo**.

### Administrar el presupuesto

1. Selecciona **Ver dashboard** o desplázate hasta **Control de Presupuesto**.
2. Consulta los indicadores superiores: presupuesto asignado, ejecución total, saldo disponible y alertas.
3. Usa los filtros **Todos**, **En rango**, **Sobregiro** y **Subejecutado**.
4. Escribe el nombre de un departamento en el campo de búsqueda.
5. Selecciona una columna de la tabla para ordenar los registros.
6. Presiona **Nuevo Registro Financiero** para abrir el formulario.
7. Ingresa el departamento, el presupuesto asignado y el monto ejecutado; luego selecciona **Guardar registro**.
8. Presiona el icono de papelera de un registro para eliminarlo.

### Revisar auditoría y tema

1. Desplázate hasta **Auditoría** para consultar las capacidades de conciliación, control interno, reportes NIIF y cumplimiento tributario.
2. Usa el control de tema del encabezado para alternar entre el modo claro y el modo oscuro.
