# RAL — Resumen público de arquitectura

[English](RAL_Public_Architecture_Brief_EN.md) · [Rudis Ecosystem](Rudis_Ecosystem_ES.md)

## Finalidad

Este documento describe los principios de confianza y autoridad de RAL, la capa de autorización de Rudis Ecosystem, sin revelar detalles privados de implementación. No acredita preparación para producción ni sustituye las especificaciones o evidencias técnicas.

## Tesis arquitectónica

RAL separa la representación de la autoridad y exige trazabilidad causal desde la intención de un actor hasta cualquier efecto que modifique el estado.

```text
ACTOR / CLIENTE
    -> INTENCIÓN
    -> IDENTIDAD / DECLARACIÓN
    -> RESOLUCIÓN DE COMPETENCIA Y AUTORIDAD
    -> EVALUACIÓN DE NORMAS
    -> MANDATO
    -> EJECUCIÓN SOBERANA
    -> RECIBO / EFECTO
    -> CONTINUIDAD
    -> AUDITORÍA / OBSERVABILIDAD
```

Lo esencial es impedir que una capa de conveniencia anterior adquiera silenciosamente autoridad de ejecución.

## Principios públicos

- **Identidad:** poseer una identidad, credencial, sesión o dispositivo no demuestra competencia ni permiso para producir efectos.
- **Evidencia:** una prueba, aunque esté firmada o verificada, no constituye una autorización ni una decisión por sí misma.
- **Representación:** los clientes y las interfaces pueden solicitar, observar y representar; no adquieren por ello autoridad.
- **Decisión y ejecución:** cada efecto debe responder a una decisión válida y a un mandato verificable. Los caminos que eludan esta relación son defectos.
- **Continuidad:** recuperar o reiniciar un sistema no debe crear autoridad nueva ni reactivar permisos obsoletos.
- **Acreditación:** implementar, superar pruebas o fusionar código no equivale a acreditar el sistema ni autorizar producción.

## Evaluación técnica

Se investiga la resistencia ante permisos obsoletos, repetición de operaciones, reutilización entre sesiones, confusión entre identidad y competencia, fabricación de contextos o mandatos, vías alternativas de ejecución, recuperación indebida de autoridad, mutaciones desde interfaces, interferencia de simulaciones y evidencia no auténtica.

## Madurez

El objetivo actual, en fase PRE-D3, es demostrar un estado soberano compartido por varios clientes controlados, una cadena causal de autoridad, recuperación, denegación segura ante fallos, compilación reproducible y evaluación independiente. D3 requiere autorización separada incluso si se demuestra lo anterior.

No se afirma seguridad integral, verificación formal completa, acreditación independiente de extremo a extremo, apertura de D3, producción, clientes reales ni gestión de dinero real.

## Revisión externa

La revisión puede avanzar desde arquitectura pública y evidencia sanitizada hasta detalle técnico bajo acuerdo de confidencialidad y acceso restringido por finalidad. Se preserva la divulgación mínima necesaria.

[Información para inversores](Investor_Read_First_ES.md) · [Documentación técnica](README.md)
