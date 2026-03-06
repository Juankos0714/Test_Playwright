// Importamos la función 'test' y 'expect' desde Playwright
// 'test' nos permite definir casos de prueba
// 'expect' nos permite hacer afirmaciones sobre el estado de la página
import { test, expect } from '@playwright/test';

// ==============================================================
// PRUEBA 1: Login exitoso con credenciales correctas
// ==============================================================
test('debe iniciar sesión correctamente con credenciales válidas', async ({ page }) => {
  // Navegamos a la página principal de nuestra aplicación
  // await pausa la ejecución hasta que la página termine de cargar
  await page.goto('http://localhost:5173');

  // Buscamos el campo de usuario por su ID y escribimos 'admin'
  // page.locator() encuentra elementos usando selectores CSS
  await page.locator('#username').fill('admin');

  // Buscamos el campo de contraseña por su ID y escribimos '1234'
  await page.locator('#password').fill('1234');

  // Buscamos el botón de login por su ID y hacemos clic
  await page.locator('#login-btn').click();

  // Verificamos que el mensaje de bienvenida sea visible
  // toBeVisible() confirma que el elemento está presente y es visible en la página
  const welcomeMessage = page.locator('#welcome-msg');
  await expect(welcomeMessage).toBeVisible();

  // Verificamos que el mensaje contenga el texto esperado
  // toContainText() verifica que el elemento contenga el texto especificado
  await expect(welcomeMessage).toContainText('¡Bienvenido! Has iniciado sesión correctamente.');

  // Verificamos que el mensaje de error NO esté visible
  // not.toBeVisible() confirma que el elemento está oculto
  const errorMessage = page.locator('#error-msg');
  await expect(errorMessage).not.toBeVisible();
});

// ==============================================================
// PRUEBA 2: Login fallido con credenciales incorrectas
// ==============================================================
test('debe mostrar error con credenciales inválidas', async ({ page }) => {
  // Navegamos a la página principal
  await page.goto('http://localhost:5173');

  // Ingresamos un usuario incorrecto
  await page.locator('#username').fill('usuario_invalido');

  // Ingresamos una contraseña incorrecta
  await page.locator('#password').fill('contraseña_incorrecta');

  // Hacemos clic en el botón de login
  // page.getByRole() busca elementos por su rol accesible
  // Es útil para botones, links, inputs, etc.
  await page.getByRole('button', { name: 'Iniciar sesión' }).click();

  // Verificamos que el mensaje de error sea visible
  const errorMessage = page.locator('#error-msg');
  await expect(errorMessage).toBeVisible();

  // Verificamos que el mensaje de error contenga el texto esperado
  await expect(errorMessage).toContainText('Error: Usuario o contraseña incorrectos.');

  // Verificamos que el mensaje de bienvenida NO esté visible
  const welcomeMessage = page.locator('#welcome-msg');
  await expect(welcomeMessage).not.toBeVisible();
});

// ==============================================================
// PRUEBA 3: Agregar un producto al carrito
// ==============================================================
test('debe agregar un producto al carrito y actualizar el contador', async ({ page }) => {
  // Navegamos a la página principal
  await page.goto('http://localhost:5173');

  // Verificamos que el contador del carrito inicia en 0
  const cartCount = page.locator('#cart-count');
  await expect(cartCount).toContainText('0');

  // Buscamos el botón "Agregar al carrito" del producto Laptop usando data-testid
  // page.getByTestId() es el método recomendado para encontrar elementos con data-testid
  const addLaptopButton = page.getByTestId('add-to-cart-laptop');

  // Hacemos clic en el botón para agregar la Laptop al carrito
  await addLaptopButton.click();

  // Verificamos que el contador del carrito se haya incrementado a 1
  await expect(cartCount).toContainText('1');

  // Verificamos que el producto "Laptop" aparezca en la lista del carrito
  // Buscamos dentro de la sección del carrito un elemento de lista que contenga "Laptop"
  const cartSection = page.locator('#cart-section');
  await expect(cartSection).toContainText('Laptop');
});

// ==============================================================
// PRUEBA 4: Buscar un producto y verificar filtrado
// ==============================================================
test('debe filtrar productos al buscar por nombre', async ({ page }) => {
  // Navegamos a la página principal
  await page.goto('http://localhost:5173');

  // Localizamos el campo de búsqueda por su ID
  const searchInput = page.locator('#search-input');

  // Escribimos "Mouse" en el campo de búsqueda
  await searchInput.fill('Mouse');

  // Verificamos que el valor del input sea "Mouse"
  // toHaveValue() verifica que un campo de entrada tenga el valor especificado
  await expect(searchInput).toHaveValue('Mouse');

  // Localizamos la tarjeta del producto Mouse usando su atributo data-product
  const mouseCard = page.locator('[data-product="mouse"]');

  // Verificamos que el producto Mouse esté visible después de la búsqueda
  await expect(mouseCard).toBeVisible();

  // Localizamos la tarjeta del producto Laptop
  const laptopCard = page.locator('[data-product="laptop"]');

  // Verificamos que el producto Laptop NO esté visible (fue filtrado)
  // not.toBeVisible() confirma que el elemento está oculto
  await expect(laptopCard).not.toBeVisible();

  // Localizamos la tarjeta del producto Teclado
  const tecladoCard = page.locator('[data-product="teclado"]');

  // Verificamos que el producto Teclado NO esté visible (fue filtrado)
  await expect(tecladoCard).not.toBeVisible();
});
