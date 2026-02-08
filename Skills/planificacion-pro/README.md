# Planificación Pro - Skill para Claude

## ¿Qué es esto?

Un Skill profesional que convierte ideas en planes ejecutables por fases, con checklist, riesgos y entregables. No más "no sé por dónde empezar": esto te da un roadmap claro.

---

## Estructura de archivos

```
planificacion-pro/
├── SKILL.md                           # Archivo principal (comportamiento)
└── recursos/
    ├── ejemplos.md                    # Casos de uso reales (3 ejemplos completos)
    ├── templates.md                   # 6 plantillas reutilizables
    └── guia-tiempos.md                # Cómo estimar tiempos realistamente
```

---

## Cuándo usar este Skill

✅ **Usa Planificación Pro cuando:**
- Necesites un plan paso a paso
- Tengas que cumplir un deadline
- Quieras ordenar tareas sueltas
- Necesites una estrategia o hoja de ruta

❌ **NO lo uses cuando:**
- Aún no tienes la idea clara → usa `brainstorming-pro` primero
- Solo necesitas feedback rápido (no planificación detallada)

---

## Qué hace el Skill

### Input que necesita (te preguntará si falta):
1. **Resultado final**: ¿Qué significa "terminado"?
2. **Fecha límite o ritmo**: ¿Hoy, esta semana, sin prisa?
3. **Recursos disponibles**: Herramientas, equipo, presupuesto, tiempo diario
4. **Criterios de éxito**: ¿Qué debe cumplir para estar "bien"?

### Output que genera:

**1. Resultado final + Criterios de éxito**
```
Resultado final: [1 frase específica]
Criterios de éxito:
1. [Criterio medible]
2. [Criterio medible]
3. [Criterio medible]
```

**2. Plan por fases (máximo 4)**
- **Fase 1: Preparación** → Todo lo necesario antes de producir
- **Fase 2: Producción/Ejecución** → Hacer el trabajo principal
- **Fase 3: Revisión/QA** → Pulir, corregir, validar
- **Fase 4: Publicación/Entrega** → Lanzar, compartir, entregar

Cada fase incluye:
- Lista de tareas en orden
- Tiempos estimados (horas o días)
- Entregable claro (qué sale de esa fase)
- Dependencias (si aplica)

**3. Riesgos y mitigación (3-5 principales)**
```
Riesgo: [Qué puede salir mal]
→ Mitigación: [Qué hacer si pasa]
```

**4. Checklist final de validación**
```
- [ ] Criterio 1
- [ ] Criterio 2
- [ ] Criterio 3
```

---

## Cómo usar el Skill

### Opción 1: Activación directa
```
"Usa planificacion-pro para crear un plan de lanzamiento de mi landing page"
```

### Opción 2: Trigger automático
Solo di lo que necesitas y el Skill debería activarse:
```
"Necesito un plan paso a paso para lanzar mi newsletter"
"Ayúdame a planear el lanzamiento de mi curso online"
"Cómo organizo el desarrollo de esta feature en 2 semanas"
```

---

## Ejemplos de prompts

**Para lanzamiento de producto:**
```
"Necesito lanzar una landing page para mi SaaS en 2 semanas. 
Uso Webflow. No tengo diseño todavía."
```

**Para proyecto de contenido:**
```
"Quiero lanzar una newsletter semanal de productividad. 
Tengo todo el tiempo del mundo. Plataforma: Substack."
```

**Para proyecto de aprendizaje:**
```
"Quiero crear un curso de Notion básico. Nunca he hecho un curso. 
Deadline: 1 mes."
```

**Para reorganizar tareas:**
```
"Tengo 15 tareas sueltas para mi app. No sé por dónde empezar. 
Ayúdame a ordenarlas."
```

---

## Reglas del Skill

### ✅ Lo que SÍ hace:
- Divide el trabajo en fases claras
- Te da tiempos estimados realistas (con buffer)
- Identifica riesgos y te da plan B
- Prioriza lo que desbloquea lo siguiente
- Se adapta a tu nivel (principiante vs avanzado)

### ❌ Lo que NO hace:
- Planes infinitos con 50 tareas
- Tareas vagas sin criterio de "listo"
- Ignorar dependencias entre tareas
- Tiempos irreales (ej: "landing completa en 1 hora")

---

## Adaptación según nivel

### Si eres **principiante**:
- Más pasos pequeños (tareas divididas)
- Explicaciones breves si no es obvio
- Herramientas gratuitas y fáciles
- Menos riesgos técnicos (no-code > código)

### Si eres **avanzado**:
- Menos pasos, más autonomía
- Optimizaciones y atajos
- Alternativas técnicas
- Asume que conoces herramientas estándar

---

## Estimación de tiempos (resumen)

El Skill usa reglas realistas para estimar:

**Regla general:** Lo que crees que tarda 2 horas, tarda 3 horas
**Primera vez:** Duplica el tiempo
**Con plantillas:** Reduce 30% del tiempo

Ver `recursos/guia-tiempos.md` para tabla completa de estimaciones por tipo de tarea.

---

## Plantillas incluidas

En `recursos/templates.md` encontrarás **6 plantillas** listas para usar:

1. **Plan estándar** (4 fases) → Proyectos medianos
2. **Plan rápido** (2 fases) → Proyectos < 1 día
3. **Reorganizar tareas** → Cuando tienes tareas sueltas
4. **Plan con estimaciones** → Cuando necesitas cronograma preciso
5. **Plan con riesgos detallados** → Proyectos complejos
6. **Plan para principiantes** → Con explicaciones paso a paso

---

## Integración con Brainstorming Pro

**Flujo recomendado:**
1. Usa **Brainstorming Pro** para generar y elegir la idea
2. Usa **Planificación Pro** para crear el plan de ejecución

**Ejemplo:**
```
[Brainstorming Pro genera 5 ideas de formatos de newsletter]
Usuario: "Me quedo con la idea #2: newsletter semanal de tips"
[Planificación Pro crea plan completo para lanzarla]
```

---

## Casos de uso reales

Ver archivo `recursos/ejemplos.md` para planes completos de:
- Landing page para SaaS (2 semanas)
- Newsletter semanal (sin prisa)
- Curso online de Notion (1 mes, principiante)

Cada ejemplo incluye las 4 fases, riesgos y checklist final.

---

## Preguntas frecuentes

**P: ¿Siempre genera 4 fases?**  
R: No. Si el proyecto es corto (< 1 día), reduce a 2-3 fases.

**P: ¿Cómo sabe si soy principiante o avanzado?**  
R: Por cómo escribes o preguntará directamente. Puedes decirle "soy principiante" para más detalle.

**P: ¿Los tiempos son exactos?**  
R: Son estimaciones conservadoras con buffer. Úsalos como guía, no verdad absoluta.

**P: ¿Puedo pedirle que ajuste el plan?**  
R: Sí. Di "tengo menos tiempo" o "necesito más detalle en la Fase 2" y lo ajustará.

**P: ¿Qué pasa si ya tengo un plan y solo quiero validarlo?**  
R: Compártelo y el Skill lo revisará y sugerirá mejoras.

**P: ¿El formato de salida es flexible?**  
R: El formato está estandarizado para consistencia, pero puedes pedir ajustes menores.

---

## Errores comunes que el Skill evita

❌ "Lo hago en un fin de semana"  
✅ Un fin de semana = 10-15 horas productivas (no 48)

❌ "Solo me toma 1 hora"  
✅ Cuenta setup, decisiones y distracciones

❌ "No pasa nada si me retraso"  
✅ Los retrasos se acumulan. El Skill incluye buffer.

❌ "Trabajo 8 horas al día"  
✅ En realidad, 4-6 horas productivas es lo normal

---

## Mejoras futuras (ideas)

- [ ] Integración con calendarios (exportar a Google Calendar)
- [ ] Plantillas específicas por industria (SaaS, ecommerce, contenido)
- [ ] Alertas de riesgo en tiempo real
- [ ] Tracking de progreso (qué % del plan llevas)

---

**Creado para que pases de idea a acción sin improvisar.**