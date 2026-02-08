# Patrones de Interacción - Solo Secret

## Filosofía de interacción

Las interacciones deben ser **significativas pero discretas**.  
Nada debe sentirse frívolo o tipo "red social tradicional".

---

## 1. Publicar un secreto

### Flujo
1. Usuario toca botón "+" o FAB
2. Se abre modal/pantalla completa con textarea
3. Escriben el secreto (mín: 10 caracteres, máx: 500)
4. Opcional: Seleccionan categoría (Amor, Trabajo, Familia, Otro)
5. Revisan privacidad (texto claro: "Esto es 100% anónimo")
6. Confirman y publican

### Feedback
- **Al escribir**: Contador de caracteres discreto abajo a la derecha
- **Al publicar**: Animación suave + mensaje "Secreto publicado. Solo tú sabes que es tuyo."
- **Si falla**: "No pudimos publicar tu secreto. Inténtalo de nuevo."

### Reglas
- No permitir textos vacíos o muy cortos (< 10 caracteres)
- No pedir confirmación doble (confiar en el usuario)
- No mostrar "vista previa" antes de publicar

---

## 2. Reaccionar con emojis

### Emojis permitidos (6 máximo)
Cada emoji tiene un **significado claro**:

| Emoji | Significado          | Cuándo usarlo                    |
|-------|----------------------|----------------------------------|
| 💙    | Te entiendo          | Empatía general                  |
| 🫂    | Te acompaño          | Apoyo emocional                  |
| 💪    | Ánimo                | Motivación                       |
| 😢    | Qué duro             | Tristeza/compasión               |
| 😅    | Me pasó igual        | Identificación con humor suave   |
| 🔥    | Me identifico        | Identificación fuerte            |

### Comportamiento
- **Un tap**: Reacción se activa con animación pop
- **Segundo tap**: Reacción se quita (sin confirmación)
- **Contador visible**: "12 💙  8 🫂  5 💪"
- **Sin límite**: El usuario puede reaccionar con todos los emojis que quiera al mismo secreto

### Feedback
- Animación: Escala 1.2x + vibración haptic suave
- Color: El emoji seleccionado se ilumina sutilmente
- Contador: Se actualiza en tiempo real

### Reglas
- No mostrar quién reaccionó (todo es anónimo)
- No permitir emojis personalizados
- No gamificar ("¡Conseguiste 10 💙!")

---

## 3. Comentar

### Flujo
1. Usuario toca "Comentar" debajo del secreto
2. Se abre input con placeholder: "Comparte tu experiencia o apoyo"
3. Escriben comentario (mín: 3 caracteres, máx: 300)
4. Publican de forma anónima

### Moderación automática (invisible)
- Filtro de palabras ofensivas → Bloqueo con mensaje empático
- Detección de información personal → Advertencia: "Este comentario podría revelar tu identidad"

### Diseño de comentarios
```
┌─────────────────────────────────────┐
│ 👤 Anónimo · hace 3 min             │
│ "A mí me pasó algo parecido.        │
│  Te entiendo completamente."        │
│                                     │
│ 💙 2  🫂 1                          │
└─────────────────────────────────────┘
```

### Reglas
- Sin avatares ni nombres (todos son "Anónimo")
- Sin hilos de respuestas (solo comentarios de primer nivel)
- Sin edición (una vez publicado, no se puede cambiar)
- Sin "me gusta" en comentarios (solo emojis al secreto original)

---

## 4. Feed de secretos

### Ordenamiento
- **Por defecto**: Recientes primero
- **Opcional**: Filtro por categoría

### Scroll infinito
- Cargar 10 secretos a la vez
- Placeholder al cargar: Skeletons discretos (no spinners)
- Estado vacío: "Aún no hay secretos cerca. Sé el primero."

### Interacción con tarjetas
- **Tap en tarjeta**: Abre vista detallada (secreto + comentarios)
- **Swipe**: No implementar (evita acciones accidentales)
- **Long press**: Mostrar opciones (Reportar, Compartir)

---

## 5. Reportar contenido

### Cuándo mostrar
- Menú de 3 puntos en cada secreto
- Opción "Reportar"

### Flujo
1. Usuario selecciona motivo:
   - Lenguaje ofensivo
   - Información personal visible
   - Contenido inapropiado
   - Spam
2. Opcional: Añadir contexto (texto libre, 100 caracteres máx)
3. Confirmar: "Tu reporte es anónimo y será revisado"

### Feedback
- No mostrar resultado inmediato
- Mensaje: "Gracias por cuidar la comunidad. Revisaremos esto pronto."

---

## 6. Notificaciones

### Tipos permitidos
- ✅ Respuesta a tu secreto
- ✅ Nueva reacción a tu secreto (agrupadas: "3 personas reaccionaron")
- ❌ "Alguien cerca publicó un secreto" (invasivo)
- ❌ Recordatorios de uso

### Diseño de notificación
```
💙 3 personas reaccionaron a tu secreto
"Hace 2 horas"
```

### Privacidad
- No mostrar el contenido del secreto en la notificación
- Solo: "Tienes X reacciones nuevas" o "Alguien comentó"

---

## 7. Compartir secreto (fuera de la app)

### Comportamiento
- Copiar link anónimo
- El secreto se abre en navegador (no requiere app instalada)
- Mensaje al compartir: "Estás compartiendo un secreto anónimo de Solo Secret"

### Reglas
- No permitir compartir quién lo escribió
- El link debe expirar en 7 días

---

## 8. Eliminación de secreto propio

### Flujo
1. Usuario abre su propio secreto
2. Menú → "Eliminar secreto"
3. Confirmación: "¿Seguro? Esto no se puede deshacer."
4. Eliminado → Mensaje: "Secreto eliminado"

### Reglas
- Solo el autor puede eliminar (reconocido por ID local, no cuenta)
- No permitir eliminar si tiene > 50 interacciones (para evitar vacíos en conversaciones)

---

## Micro-interacciones clave

| Acción                  | Feedback visual               | Feedback haptic        | Timing  |
|-------------------------|-------------------------------|------------------------|---------|
| Publicar secreto        | Fade in + slide up            | Vibración media        | 300ms   |
| Reacción con emoji      | Pop escala 1.2x               | Vibración suave        | 200ms   |
| Comentario publicado    | Fade in desde abajo           | Vibración suave        | 250ms   |
| Error al publicar       | Shake + borde rojo            | Vibración fuerte (2x)  | 400ms   |
| Scroll al final del feed| Mensaje discreto: "Eso es todo por ahora" | Sin vibración | -       |

---

## Casos especiales

### Primer uso (Onboarding)
- Mostrar tooltips discretos:
  1. "Publica tu primer secreto aquí"
  2. "Reacciona para acompañar a otros"
  3. "Todo es anónimo. Siempre."

### Límite de publicaciones (anti-spam)
- Máximo 5 secretos por día
- Si intenta publicar más: "Hoy ya compartiste 5 secretos. Vuelve mañana para publicar más."

### Modo oscuro (único)
- Solo Secret solo existe en modo oscuro (parte de la identidad)
- No ofrecer modo claro

---

## Recordatorio final

Cada interacción debe sentirse **intencionada, no accidental**.  
Si algo puede malinterpretarse, simplificarlo o eliminarlo.
