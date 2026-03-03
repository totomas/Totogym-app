# TotoGym App - Mobile-first MVP

**Descripción**
Aplicación web (Next.js) mobile-first para registrar comidas y entrenamientos.
Incluye captura con cámara, estimación básica de calorías (local/mock) y almacenamiento local por defecto.
Diseñada para poder funcionar **sin configurar servicios externos**. Opcionalmente puedes conectar Supabase, Calorie Mama o OpenAI añadiendo variables de entorno.

## Cómo usar (local, sin cambios)
1. Instala dependencias:
```bash
npm install
```
2. Ejecuta en modo desarrollo:
```bash
npm run dev
```
3. Abre en tu teléfono o emulador: `http://localhost:3000/food-log`

## Estructura
- `pages/` - páginas Next.js
- `components/` - componentes React (CameraCapture, FoodCard)
- `pages/api/` - endpoints API: recognize (imagen → kcal), save-food, summary
- `data/food_logs.json` - DB local (creado automáticamente)
- `public/uploads/` - imágenes guardadas

## Integraciones opcionales (configurar `.env.local`)
- CALORIEMAMA_API_KEY — para reconocimiento real de comida
- NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY — para usar Supabase en lugar del DB local
- OPENAI_API_KEY — para resúmenes IA (si no está, se usa resumen local)

La app ya funciona localmente sin configurar nada más.

## Notas de privacidad
Las imágenes quedan guardadas localmente en `public/uploads/` si no configuras Supabase. Si conectas una API externa para reconocimiento, las fotos pueden enviarse a ese servicio — revisa la política de privacidad del proveedor.

## Autor
Tomás — entrega lista para subir a GitHub.

