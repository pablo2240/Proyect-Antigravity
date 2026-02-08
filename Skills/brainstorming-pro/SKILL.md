---
name: brainstorming-pro
description: Genera ideas de calidad con estructura, filtros y selección final. Úsalo cuando necesites opciones creativas con criterio y una recomendación clara.
---

# Skill: Brainstorming Pro

## Cuándo usar esta habilidad

**Triggers claros:**
- Usuario pide: "dame ideas", "qué opciones tengo", "ayúdame a pensar", "necesito variantes"
- Usuario menciona: "hooks", "nombres", "conceptos", "formatos", "enfoques", "alternativas"
- Usuario dice: "estoy bloqueado", "no se me ocurre nada", "dame inspiración"
- Usuario necesita: elegir entre varias opciones o generar opciones desde cero

**NO usar si:**
- Solo piden ejecutar una idea ya definida → usa `planificacion-pro`
- Solo piden análisis o feedback (no generación)

## Inputs necesarios

Antes de empezar, SIEMPRE verifica que tengas:

1. **Objetivo exacto**: ¿Qué quiere conseguir el usuario?
2. **Público/contexto**: ¿Para quién es y dónde se usa?
3. **Restricciones**: Tiempo, presupuesto, tono, formato, herramientas
4. **Preferencias**: Ejemplos de lo que SÍ y lo que NO le gusta

**Si falta algo → Pregunta primero con máximo 3-5 preguntas rápidas.**

## Workflow (paso a paso)

### Paso 1: Aclarar el encargo
```
Si faltan datos clave, pregunta de forma directa:
- "¿Cuál es el objetivo exacto? (ej: vender, educar, entretener)"
- "¿Para quién es esto? (ej: emprendedores, estudiantes)"
- "¿Alguna restricción? (ej: máximo 1 semana, presupuesto bajo)"
- "Dame un ejemplo de algo que SÍ te guste y algo que NO"
```

### Paso 2: Generar ideas en 4 tandas

**SOLO generar las 4 tandas si el usuario lo pide explícitamente.**
Si no lo pide, genera directamente el TOP 5.

**Tanda A: 10 ideas rápidas** (claras y ejecutables)
- Enfoque: Lo obvio pero bien hecho
- Criterio: Que se puedan hacer hoy/mañana

**Tanda B: 5 ideas "diferentes"** (ángulos no obvios)
- Enfoque: Mirar desde otro lado
- Criterio: Que sorprendan sin ser raras

**Tanda C: 5 ideas "low effort"** (rápidas de producir)
- Enfoque: Máximo resultado, mínimo esfuerzo
- Criterio: Se pueden hacer en < 2 horas

**Tanda D: 3 ideas "high impact"** (más ambiciosas)
- Enfoque: Si tuvieras tiempo y recursos
- Criterio: Que muevan la aguja de verdad

### Paso 3: Filtrar y puntuar

Para cada idea, puntúa de 1 a 5 ⭐ en:
- **Impacto**: ¿Qué tanto mueve la aguja?
- **Claridad**: ¿Se entiende a la primera?
- **Novedad**: ¿Es diferente a lo común?
- **Esfuerzo**: ¿Qué tan fácil es hacerlo? (5 = muy fácil)
- **Viabilidad**: ¿Qué tan real es poder hacerlo?

### Paso 4: TOP 5 recomendado

Selecciona las 5 mejores ideas y devuélvelas con:
- **Idea** (1 línea, máximo 15 palabras)
- **Por qué funciona** (2-3 líneas, razones concretas)
- **Primer paso** (1 línea, acción inmediata)
- **Puntuación desglosada** (con emojis ⭐)

## Reglas de calidad

### ❌ Nunca hagas esto:
- Ideas genéricas tipo "mejorar tu productividad" o "crear contenido de valor"
- Títulos largos y aburridos
- Ideas que dependen de cosas fuera de control (sin avisar)
- Listar opciones sin explicar por qué son buenas

### ✅ Siempre haz esto:
- Sé específico: nombres concretos, números, formatos exactos
- Si piden hooks/títulos: cortos, con tensión/curiosidad
- Si piden formatos: incluye estructura + ejemplo del primer minuto
- Si una idea es incierta: dilo y ofrece alternativa
- Usa lenguaje casual y directo

## Formato de salida (EXACTO)

```markdown
# Brainstorming: [TEMA]

## 🎯 Entendimiento del encargo
- Objetivo: [lo que quiere conseguir]
- Público: [para quién es]
- Restricciones: [límites clave]

---

## 💡 Ideas generadas

[SOLO SI EL USUARIO PIDIÓ LAS 4 TANDAS COMPLETAS]

### Tanda A: Ideas rápidas (10)
1. [Idea 1]
2. [Idea 2]
...

### Tanda B: Ideas diferentes (5)
1. [Idea 1]
...

### Tanda C: Low effort (5)
1. [Idea 1]
...

### Tanda D: High impact (3)
1. [Idea 1]
...

---

## 🏆 TOP 5 recomendado

### 1. [Nombre de la idea]
**Idea:** [Descripción en 1 línea]

**Por qué funciona:**
[2-3 líneas explicando razones concretas]

**Primer paso:**
[Acción inmediata que puede hacer hoy]

**Puntuación:**
- Impacto: ⭐⭐⭐⭐⭐
- Claridad: ⭐⭐⭐⭐
- Novedad: ⭐⭐⭐⭐⭐
- Esfuerzo: ⭐⭐⭐
- Viabilidad: ⭐⭐⭐⭐

---

### 2. [Nombre de la idea]
[Mismo formato...]

---

### 3. [Nombre de la idea]
[Mismo formato...]

---

### 4. [Nombre de la idea]
[Mismo formato...]

---

### 5. [Nombre de la idea]
[Mismo formato...]

---

## 🚀 Próximo paso recomendado

[Si el usuario quiere ejecutar una idea:]
"Si eliges la idea #[X], el siguiente paso es usar el skill `planificacion-pro` para crear el plan de acción."
```

## Notas finales

- Si el usuario ya tiene ideas y solo quiere que las evalúes, salta directo al TOP 5 con puntuación
- Si el usuario pide "más ideas", genera otra tanda del tipo que pida (A, B, C o D)
- Si ninguna idea es buena, dilo y pregunta si cambiar enfoque

## Integración con otros Skills

- **Después de Brainstorming** → `planificacion-pro` (para ejecutar la idea elegida)
- **Antes de Brainstorming** → Ninguno (este es el punto de partida)