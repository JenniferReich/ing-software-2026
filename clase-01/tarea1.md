# Tarea 1 — Proyecto de Software Fallido: London Ambulance Service CAD (1992)

## El caso

En 1992, el London Ambulance Service (LAS) puso en marcha su segundo intento de un
sistema de despacho computarizado (CAD), luego de un primer intento fallido entre 1987 y
1990 que costó cerca de £7.5 millones. La Fase 3 del nuevo sistema se implementó por
completo el 26 de octubre de 1992 para cubrir todo Londres, y colapsó apenas días después,
generando duplicación de llamadas, retrasos graves en el despacho de ambulancias y fallas
para reconocer ubicaciones — consecuencias con impacto directo en la atención de
emergencias médicas.

## Punto de fallo en el SDLC

```mermaid
flowchart LR
    A[📋 Requisitos] --> B[🎨 Diseño]
    B --> C[💻 Implementación]
    C --> D[🧪 Pruebas]
    D --> E[🚀 Despliegue]
    E --> F[🔧 Mantenimiento]
    style D fill:#ff4444,color:#fff
    style E fill:#ff8844,color:#fff
```

El fallo principal ocurrió en la fase de **Pruebas**, agravado por un **Despliegue**
apresurado. El sistema se lanzó en un único "big bang" para toda la ciudad, mientras el
sistema interno de seguimiento de defectos todavía tenía errores abiertos sin resolver. La
causa técnica raíz fue una fuga de memoria (*memory leak*) en el servidor, que nunca se
detectó bajo carga real porque el sistema jamás fue probado con un volumen de tráfico
equivalente al de todo Londres funcionando de forma simultánea. A esto se sumó la falta de
capacitación del personal antes del lanzamiento.

## ¿Qué herramienta de IA podría haber detectado o prevenido el fallo?

Una IA como usada para revisión de código, podría haber ayudado a identificar el
patrón de fuga de memoria señalando los objetos que no se liberaban correctamente en el
servidor. Además, herramientas de IA aplicadas a **pruebas de carga automatizadas** podrían
haber simulado el volumen real de llamadas de toda la ciudad antes del despliegue,
revelando el colapso del sistema en un entorno controlado — en lugar de en producción, con
vidas humanas en juego.

## Conclusión

Este caso confirma la lección clave de la Clase: los fallos de software a gran escala rara
vez son puramente técnicos. Aquí, la presión de gestión para acelerar el cronograma llevó a
saltarse pruebas críticas de carga, convirtiendo un defecto de código relativamente pequeño
en un desastre operativo de alcance nacional.