## AGENTS


Proyecto: Un menú digital de restaurante con dos opciones : para ordenar desde la mesa y para ordenar desde casa.

Estructura del contenido

- Categorías de platillos (entradas, platos fuertes, postres, bebidas, etc.)
- Nombre, descripción y precio de cada platillo
- Fotos atractivas de los platillos
- Indicadores de alérgenos o etiquetas (vegetariano, sin gluten, picante, etc.)
- Disponibilidad o platillos del día


Stack de tecnología:

- HTML
- Componentes shadcnUI
- TypeScript 
- Tailwinds

Experiencia de usuario
- Búsqueda y filtros por categoría
- Carrito de pedidos (si habrá órdenes en línea)
- Diseño responsive para móvil (la mayoría accede desde el celular)
- Modo oscuro opcional

Preferencias de diseño:
- Moderno
- Responsive
- Minimalista
- Claro
- Intuitivo
- Accesible

Funcionalidad
- QR code para acceder al menú desde mesa y desde la casa
- Cuando el usuario accede desde la casa o desde otro lugar que no sea restaurante, debera llevarlo a poner sus datos
y a hacer el pago
- Sección de promociones o destacados
- Información del restaurante (horarios, dirección, contacto)
- Carrito de órdenes con resumen
- Búsqueda — filtra platillos al instante

Pantalla de entrada — el cliente elige cómo quiere ordenar:
- Flujo "Estoy en el restaurante": Escanea QR de la mesa → mesa detectada automáticamente → directo al menú con "Mesa 7" visible en el navbar
- Flujo "Desde casa": ve el menú, agrega al carrito, llena sus datos (nombre, tel, email, dirección o pickup, método de pago), se hace el pago y despues se le dice el tiempo estimado de su entrega

Al tocar cualquier platillo se abre el modal con:
- Ingredientes completos en chips
- Alérgenos destacados en rojo
- Selector de tamaño (Sencilla / Doble / Grande…) con precio dinámico
- Opciones de personalización (sin cebolla, extra tocino…)
- Selector de cantidad y precio final actualizado en tiempo real
- Botón "Agregar al carrito"