# TechStore Demo - Aplicación Educativa con Playwright

Aplicación web de demostración diseñada para enseñar pruebas automatizadas con Playwright.

## Características de la Aplicación

- **Login**: Sistema de autenticación simple (usuario: `admin`, contraseña: `1234`)
- **Catálogo de Productos**: 3 productos de tecnología (Laptop, Mouse, Teclado)
- **Carrito de Compras**: Agregar productos y ver el contador actualizado
- **Buscador**: Filtro en tiempo real de productos

## Ejecutar la Aplicación

```bash
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Ejecutar las Pruebas de Playwright

### Instalar Playwright (si no está instalado)

```bash
npx playwright install
```

### Ejecutar todas las pruebas

```bash
npm test
```

### Ejecutar pruebas en modo UI (interfaz visual)

```bash
npm run test:ui
```

## Pruebas Incluidas

1. **Login exitoso**: Verifica que las credenciales correctas muestren el mensaje de bienvenida
2. **Login fallido**: Verifica que las credenciales incorrectas muestren un mensaje de error
3. **Agregar al carrito**: Verifica que agregar un producto incremente el contador del carrito
4. **Buscar productos**: Verifica que el filtro de búsqueda funcione correctamente

## Estructura del Proyecto

```
.
├── index.html              # Aplicación completa (HTML + CSS + JS)
├── tests/
│   └── tienda.spec.js     # Pruebas de Playwright con comentarios educativos
├── playwright.config.js    # Configuración de Playwright
└── package.json           # Dependencias y scripts
```

## Elementos con ID/data-testid para Pruebas

- `#cart-count` - Contador del carrito
- `#username` - Campo de usuario
- `#password` - Campo de contraseña
- `#login-btn` - Botón de login
- `#welcome-msg` - Mensaje de bienvenida
- `#error-msg` - Mensaje de error
- `#search-input` - Campo de búsqueda
- `data-testid="add-to-cart-laptop"` - Botón agregar Laptop
- `data-testid="add-to-cart-mouse"` - Botón agregar Mouse
- `data-testid="add-to-cart-teclado"` - Botón agregar Teclado
