# Etiqueta Generator

Aplicacion web para crear etiquetas profesionales de supermercado con vista previa en tiempo real y descarga como PNG.

## Caracteristicas

- Editor interactivo con controles en tiempo real
- Vista previa en vivo del diseno
- 4 temas visuales: Modern Dark, Clean White, Eco Fresh, Super Saver
- 5 formas de etiqueta: Rectangular, Cerdo, Vaca, Cordero, Personalizado
- 6 fuentes Google disponibles
- Control de precios con multiples divisas ($, Bs, EUR)
- Posicionamiento XY de elementos de texto
- Descarga como PNG de alta resolucion
- Persistencia automatica en localStorage

## Stack Tecnologico

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 7
- **Exportacion:** html2canvas
- **Iconos:** lucide-react
- **Testing:** Vitest + Testing Library
- **Linting:** ESLint con TypeScript y reglas de accesibilidad

## Instalacion

```bash
# Clonar el repositorio
git clone git@github.com:skillparty/etiquetaGenerator.git
cd etiquetaGenerator

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## Scripts Disponibles

| Comando | Descripcion |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Compila el proyecto para produccion |
| `npm run preview` | Vista previa de la build de produccion |
| `npm run lint` | Ejecuta ESLint |
| `npm run type-check` | Verifica tipos con TypeScript |
| `npm run test` | Ejecuta tests en modo watch |
| `npm run test:run` | Ejecuta tests una sola vez |

## Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── LabelEditor.tsx  # Panel de edicion
│   ├── LabelEditor.css
│   ├── LabelPreview.tsx # Vista previa y descarga
│   └── LabelPreview.css
├── context/             # Context API
│   └── LabelContext.tsx # Estado global y persistencia
├── types/               # Definiciones TypeScript
│   └── index.ts
├── utils/               # Utilidades
│   └── layoutPresets.ts # Presets de diseno por forma
├── test/                # Tests
│   ├── setup.ts
│   └── LabelContext.test.tsx
├── App.tsx              # Componente principal
├── App.css
├── main.tsx             # Punto de entrada
└── index.css            # Estilos globales
```

## Uso

1. **Editar Producto:** Introduce el nombre, precio y peso del producto
2. **Agregar Logo:** Sube una imagen PNG/JPG para el branding
3. **Personalizar:** Selecciona tema, marco, forma y tipografia
4. **Ajustar:** Usa los controles de posicion y tamano
5. **Descargar:** Haz clic en "Descargar Etiqueta" para obtener un PNG

## Desarrollo

El proyecto usa:
- TypeScript estricto para type safety
- Context API para manejo de estado
- localStorage para persistencia automatica
- CSS separado por componente
- Vitest para testing

## Licencia

MIT
