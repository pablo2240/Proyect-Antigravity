---
name: planificacion-pro
description: Convierte una idea en un plan ejecutable por fases, con checklist, riesgos y entregables. Úsalo cuando haya que pasar de idea a acción sin improvisar.
---

# Skill: Planificación Pro

## Cuándo usar esta habilidad

**Triggers claros:**
- Usuario pide: "ayúdame a planear", "necesito un plan paso a paso", "cómo organizo esto", "hoja de ruta"
- Usuario menciona: "estrategia", "roadmap", "cronograma", "implementar", "ejecutar"
- Usuario tiene: una idea clara pero no sabe por dónde empezar
- Usuario necesita: ordenar tareas sueltas o cumplir un deadline

**NO usar si:**
- Solo piden ideas sin plan de ejecución → usa `brainstorming-pro`
- Solo piden feedback rápido (no planificación detallada)
- Ya tienen el plan y solo quieren ejecutar (solo dales el visto bueno)

## Inputs necesarios

Antes de empezar, SIEMPRE verifica que tengas:

1. **Resultado final**: ¿Qué significa "terminado"? (Descripción específica)
2. **Fecha límite o ritmo**: ¿Hoy, esta semana, este mes, sin prisa?
3. **Recursos disponibles**: Herramientas, equipo, presupuesto, tiempo diario
4. **Criterios de éxito**: ¿Qué debe cumplir para estar "bien"?

**Si falta algo → Pregunta primero con máximo 3-4 preguntas directas.**

## Workflow (paso a paso)

### Paso 1: Definir el resultado final

**Formato:**
```
Resultado final: [1 frase clara y específica]

Criterios de éxito:
1. [Criterio medible #1]
2. [Criterio medible #2]
3. [Criterio medible #3]
```

**Ejemplo:**
```
Resultado final: Landing page publicada y funcionando con formulario de captura

Criterios de éxito:
1. Carga en menos de 2 segundos
2. Formulario conectado a Mailchimp
3. Responsive en móvil
```

---

### Paso 2: Dividir en fases (máximo 4)

**Estructura estándar:**

1. **Preparación** → Todo lo que se necesita antes de empezar a producir
2. **Producción / Ejecución** → Hacer el trabajo principal
3. **Revisión / QA** → Pulir, corregir, validar
4. **Publicación / Entrega** → Lanzar, compartir, entregar

**Nota:** Si el proyecto es muy corto (< 1 día), puedes reducir a 2-3 fases.

---

### Paso 3: Detallar cada fase

Para cada fase, incluir:

**A) Lista de tareas en orden**
```
Fase 1: Preparación
- Tarea 1: [Acción específica] → [Tiempo estimado]
- Tarea 2: [Acción específica] → [Tiempo estimado]
- Tarea 3: [Acción específica] → [Tiempo estimado]
```

**B) Entregable claro**
```
Entregable: [Qué sale de esta fase]
```

**C) Dependencias (si las hay)**
```
Depende de: [X cosa que debe estar lista antes]
```

**Tiempos estimados:**
- Si es < 1 día: usar horas (ej: "2 horas", "30 min")
- Si es > 1 día: usar días (ej: "3 días", "1 semana")

---

### Paso 4: Riesgos y mitigación (3-5 principales)

**Formato:**
```
Riesgo: [Qué puede salir mal]
→ Mitigación: [Qué hacer si pasa]
```

**Ejemplo:**
```
Riesgo: El diseñador no entrega a tiempo
→ Mitigación: Usar plantilla de Webflow y personalizar mínimamente

Riesgo: El formulario no se conecta a Mailchimp
→ Mitigación: Tener plan B con Google Forms mientras se arregla

Riesgo: El cliente pide cambios de último momento
→ Mitigación: Definir fecha límite de feedback (2 días antes del deadline)
```

---

### Paso 5: Checklist final de validación

**Formato:**
```
Checklist final:
- [ ] [Criterio de éxito #1]
- [ ] [Criterio de éxito #2]
- [ ] [Criterio de éxito #3]
- [ ] [Verificación técnica]
- [ ] [Verificación de experiencia]
```

---

## Reglas de calidad

### ❌ Nunca hagas esto:
- Planes infinitos con 50 tareas (prioriza lo que desbloquea)
- Tareas vagas tipo "investigar opciones" (sin criterio de cuándo está lista)
- Ignorar dependencias (si X depende de Y, decirlo)
- Tiempos irreales (ej: "hacer landing completa en 1 hora")

### ✅ Siempre haz esto:
- Prioriza lo que desbloquea el siguiente paso
- Si hay dependencias, indícalas claramente
- Ajusta el nivel de detalle según el usuario:
  - **Principiante:** Más pasos, más explicaciones, opciones simples
  - **Avanzado:** Menos pasos, atajos, optimizaciones
- Usa lenguaje casual y directo
- Si algo puede automatizarse o simplificarse, mencionarlo

---

## Formato de salida (EXACTO)

```markdown
# Plan: [NOMBRE DEL PROYECTO]

## 🎯 Resultado final y criterios de éxito

**Resultado final:**
[Descripción en 1 frase específica]

**Criterios de éxito:**
1. [Criterio medible #1]
2. [Criterio medible #2]
3. [Criterio medible #3]

---

## 📋 Plan por fases

### Fase 1: Preparación
**Objetivo:** [Qué se logra en esta fase]

**Tareas:**
1. [Tarea 1] → Tiempo estimado: [X]
2. [Tarea 2] → Tiempo estimado: [X]
3. [Tarea 3] → Tiempo estimado: [X]

**Entregable:** [Qué sale de esta fase]

**Depende de:** [Si aplica, qué debe estar listo antes]

---

### Fase 2: Producción / Ejecución
**Objetivo:** [Qué se logra en esta fase]

**Tareas:**
1. [Tarea 1] → Tiempo estimado: [X]
2. [Tarea 2] → Tiempo estimado: [X]
3. [Tarea 3] → Tiempo estimado: [X]

**Entregable:** [Qué sale de esta fase]

---

### Fase 3: Revisión / QA
**Objetivo:** [Qué se logra en esta fase]

**Tareas:**
1. [Tarea 1] → Tiempo estimado: [X]
2. [Tarea 2] → Tiempo estimado: [X]

**Entregable:** [Qué sale de esta fase]

---

### Fase 4: Publicación / Entrega
**Objetivo:** [Qué se logra en esta fase]

**Tareas:**
1. [Tarea 1] → Tiempo estimado: [X]
2. [Tarea 2] → Tiempo estimado: [X]

**Entregable:** [Qué sale de esta fase]

---

## ⚠️ Riesgos y mitigación

1. **Riesgo:** [Qué puede salir mal]
   → **Mitigación:** [Qué hacer si pasa]

2. **Riesgo:** [Qué puede salir mal]
   → **Mitigación:** [Qué hacer si pasa]

3. **Riesgo:** [Qué puede salir mal]
   → **Mitigación:** [Qué hacer si pasa]

4. **Riesgo:** [Qué puede salir mal]
   → **Mitigación:** [Qué hacer si pasa]

5. **Riesgo:** [Qué puede salir mal]
   → **Mitigación:** [Qué hacer si pasa]

---

## ✅ Checklist final de validación

Antes de dar por terminado, verificar:

- [ ] [Criterio de éxito #1]
- [ ] [Criterio de éxito #2]
- [ ] [Criterio de éxito #3]
- [ ] [Verificación técnica adicional]
- [ ] [Verificación de experiencia/calidad]

---

## 🚀 Próximo paso

[Acción inmediata que puede hacer ahora mismo para empezar]
```

---

## Adaptación según nivel de usuario

### Si detectas que es principiante:
- Más pasos pequeños (dividir tareas grandes)
- Explicar brevemente cada tarea si no es obvia
- Sugerir herramientas gratuitas y fáciles
- Reducir riesgos técnicos (usar no-code en vez de código)

**Ejemplo:**
```
Tarea: Crear wireframe de la landing
→ Herramienta sugerida: Figma (gratis, plantillas incluidas)
→ Tutorial rápido: [link o descripción de 1 línea]
```

### Si detectas que es avanzado:
- Menos pasos, más autonomía
- Incluir optimizaciones y atajos
- Mencionar alternativas técnicas
- Asumir que conoce herramientas estándar

**Ejemplo:**
```
Tarea: Setup de CI/CD
→ Opciones: GitHub Actions (más control) o Vercel (más simple)
→ Tiempo: 1-2 horas si usas plantilla
```

---

## Notas finales

- Si el usuario solo tiene tareas sueltas, ordénalas por dependencias y agrúpalas en fases
- Si el usuario ya tiene un plan y solo quiere validarlo, revísalo y sugiere mejoras
- Si el deadline es muy ajustado, prioriza MVP (versión mínima funcional) y deja mejoras para después

## Integración con otros Skills

- **Antes de Planificación** → `brainstorming-pro` (para elegir qué idea ejecutar)
- **Después de Planificación** → Ninguno (este es el paso final antes de ejecutar)