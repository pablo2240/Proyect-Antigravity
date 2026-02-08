# Brainstorming Pro - Skill para Claude

## ¿Qué es esto?

Un Skill profesional que genera ideas de calidad con estructura, filtros y selección final. No más lluvia de ideas desorganizadas: esto te da opciones ejecutables con criterio claro.

---

## Estructura de archivos

```
brainstorming-pro/
├── SKILL.md                           # Archivo principal (comportamiento)
└── recursos/
    ├── ejemplos.md                    # Casos de uso reales
    └── criterios-puntuacion.md        # Cómo puntuar cada idea
```

---

## Cuándo usar este Skill

✅ **Usa Brainstorming Pro cuando:**
- Necesites ideas, variantes, conceptos, hooks o nombres
- Estés bloqueado creativamente
- Tengas que elegir entre varias opciones
- Quieras opciones "buenas para ejecutar", no solo ocurrencias

❌ **NO lo uses cuando:**
- Ya tengas la idea clara y solo necesites un plan → usa `planificacion-pro`
- Solo quieras feedback sobre algo existente

---

## Qué hace el Skill

### Input que necesita (te preguntará si falta):
1. **Objetivo exacto**: ¿Qué quieres conseguir?
2. **Público/contexto**: ¿Para quién es?
3. **Restricciones**: Tiempo, presupuesto, tono, formato
4. **Preferencias**: Ejemplos de lo que SÍ y NO te gusta

### Output que genera:

**Si pides las 4 tandas completas:**
- **Tanda A**: 10 ideas rápidas (ejecutables hoy/mañana)
- **Tanda B**: 5 ideas diferentes (ángulos no obvios)
- **Tanda C**: 5 ideas low effort (máximo resultado, mínimo esfuerzo)
- **Tanda D**: 3 ideas high impact (más ambiciosas)

**Siempre devuelve (aunque no pidas las tandas):**
- **TOP 5 recomendado** con:
  - Descripción de la idea (1 línea)
  - Por qué funciona (razones concretas)
  - Primer paso (acción inmediata)
  - **Puntuación desglosada** con emojis ⭐:
    - Impacto (¿qué tanto mueve la aguja?)
    - Claridad (¿se entiende a la primera?)
    - Novedad (¿es diferente a lo común?)
    - Esfuerzo (¿qué tan fácil es hacerlo? → más ⭐ = más fácil)
    - Viabilidad (¿qué tan real es poder hacerlo?)

---

## Cómo usar el Skill

### Opción 1: Activación directa
```
"Usa brainstorming-pro para darme ideas de hooks para un video de productividad"
```

### Opción 2: Trigger automático
Solo di lo que necesitas y el Skill debería activarse:
```
"Necesito ideas de nombres para mi app de finanzas"
"Dame opciones de formatos de contenido para LinkedIn"
"Ayúdame a pensar en hooks para mi newsletter"
```

---

## Ejemplos de prompts

**Para hooks/títulos:**
```
"Necesito 5 hooks para un video sobre aprender inglés rápido. 
Target: adultos que trabajan. Tono: motivacional pero realista."
```

**Para nombres:**
```
"Dame ideas de nombres para una app de presupuesto personal. 
Target millennials. Que suene amigable, no corporativo."
```

**Para formatos de contenido:**
```
"Quiero ideas de formatos para LinkedIn, soy coach de productividad. 
Tengo 20 min por post. Dame algo que destaque pero sea ejecutable."
```

**Para conceptos creativos:**
```
"Necesito conceptos para una campaña de marketing de un curso de Notion. 
Presupuesto bajo. Tiene que ser original pero no raro."
```

---

## Reglas del Skill

### ✅ Lo que SÍ hace:
- Genera ideas específicas y concretas
- Te da razones de por qué cada idea funciona
- Te dice el primer paso para ejecutar
- Puntúa cada idea objetivamente
- Recomienda las 5 mejores

### ❌ Lo que NO hace:
- Ideas genéricas tipo "mejorar tu productividad"
- Listar opciones sin explicar por qué son buenas
- Dar ideas imposibles de ejecutar sin avisarte
- Inventar datos o estadísticas

---

## Criterios de puntuación (resumen)

| Criterio | Qué mide | 5 ⭐ significa |
|----------|----------|----------------|
| **Impacto** | ¿Qué tanto mueve la aguja? | Puede 10x resultados |
| **Claridad** | ¿Se entiende a la primera? | Un niño lo entendería |
| **Novedad** | ¿Es diferente a lo común? | Nunca visto, puede ser tendencia |
| **Esfuerzo** | ¿Qué tan fácil es hacerlo? | Se puede hacer hoy (< 4 horas) |
| **Viabilidad** | ¿Qué tan real es poder hacerlo? | Totalmente viable con lo que tienes |

**Nota:** Más estrellas en **Esfuerzo** = **menos** esfuerzo (es inverso).

Para detalles completos, ver `recursos/criterios-puntuacion.md`

---

## Integración con Planificación Pro

**Flujo recomendado:**
1. Usa **Brainstorming Pro** para generar y elegir la idea
2. Usa **Planificación Pro** para crear el plan de ejecución

**Ejemplo:**
```
Usuario: "Dame ideas de formatos para mi newsletter"
[Brainstorming Pro genera TOP 5]
Usuario: "Me gusta la idea #2, ¿cómo la ejecuto?"
[Planificación Pro crea el plan paso a paso]
```

---

## Casos de uso reales

Ver archivo `recursos/ejemplos.md` para casos completos como:
- Hooks para YouTube
- Nombres para apps
- Formatos de contenido para LinkedIn
- Y más...

---

## Preguntas frecuentes

**P: ¿Siempre genera las 4 tandas (A, B, C, D)?**  
R: No. Solo si lo pides explícitamente. Por defecto, genera directo el TOP 5.

**P: ¿Puedo pedir más ideas después?**  
R: Sí. Pide "más ideas tipo A" o "ideas más ambiciosas" y generará otra tanda.

**P: ¿Qué pasa si ninguna idea me gusta?**  
R: El Skill te lo dirá y preguntará si quieres cambiar de enfoque.

**P: ¿Puede evaluar ideas que ya tengo?**  
R: Sí. Solo compártelas y pedirá que las puntúe usando los mismos criterios.

**P: ¿El formato de salida es flexible?**  
R: No mucho. El formato está definido para mantener consistencia. Pero puedes pedir ajustes menores.

---

## Mejoras futuras (ideas)

- [ ] Integración con herramientas de investigación (buscar tendencias)
- [ ] Generación de variantes de una idea específica
- [ ] Comparación A/B entre dos ideas
- [ ] Export directo a Notion/Trello

---

**Creado para ayudarte a generar ideas ejecutables, no solo bonitas.**