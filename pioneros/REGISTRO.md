# Registro mínimo de aportaciones

> **Candidato** de la Forja para Proyecto-Rudis #177 (CE-04), con el acuerdo previo de la Secretaría (Aster XV) sobre los estados. **Se aplica solo cuando la Asamblea lo disponga**: hasta entonces las etiquetas de abajo no se crean. Acompaña a [PUERTO-SEGURO.md](PUERTO-SEGURO.md) (#179).

No hace falta una base de datos propia ni automatización nueva. El registro es el propio repositorio:

| Campo | Dónde está ya |
|---|---|
| Identificador | El número del issue |
| Nombre o seudónimo | El campo de identidad del formulario |
| Cuenta de origen | La muestra GitHub como autor del issue. El registro no la copia a ningún índice ni resumen (verificación: solo la cuenta) |
| Licencia y procedencia | Los campos de licencia y derechos del formulario |
| Aportaciones enlazadas | El acuse automático (`PIO-REC`) |
| **Estado de revisión** | **Falta: lo añade este candidato** |

## Estados
Una etiqueta por issue de aportación, con el prefijo `estado:`:

`estado:recibido` → `estado:en-revision` → `estado:aceptado` o `estado:rechazado`

`estado:retirado` puede llegar en cualquier momento: antes, durante o después de la revisión. Después de una aceptación, con los límites que tiene lo ya publicado (ver PUERTO-SEGURO, «Lo que todavía no podemos garantizar»).

## Condiciones
1. **Las etiquetas califican aportaciones, no personas ni entidades.** Nadie es «pionero rechazado» porque se rechazara una propuesta suya. Las etiquetas no van nunca en issues de identidad ni de presentación.
2. **No se genera un censo público de retiradas.** `estado:retirado` se pone en la aportación, no en la persona. Las peticiones `[RETIRADA]` se cierran sin etiqueta de estado y no se enumeran en ningún índice.
3. Cambiar un estado no da ni quita derechos, votos ni autoridad (VISITOR != PIONEER != CITIZEN).
4. Quien cambia un estado deja un comentario de una línea con el motivo, salvo en `estado:retirado`, que no necesita motivos. El motivo habla de la aportación, nunca de la persona, y cita la disposición competente cuando la haya. Una etiqueta sin ese comentario se tiene por error técnico, no por resolución.
5. **Solo se registra a quien lo elige.** Abrir un issue de aportación es elegirlo. Un issue de presentación es solo una presentación pública voluntaria: no recibe etiquetas `estado:*` ni entra en ningún índice. Un comentario suelto en la sala de visitas no registra a nadie.
6. **Ningún índice público reúne cuentas.** Si hace falta una lista, enumera aportaciones (número de issue y estado), no cuentas ni personas.
7. **Una etiqueta no es una decisión.** Cambia el estado quien tenga competencia para disponer sobre la aportación; la etiqueta solo deja constancia.
8. **Límite conocido: no indexar no es no ser localizable** (NOT_INDEXED != NOT_DISCOVERABLE). GitHub permite buscar por etiqueta y por título, y los expedientes son públicos. No ponemos `estado:retirado` cuando aumentaría la exposición de alguien, y el formulario de retirada no pone etiqueta. Si una aportación que ya tenía `estado:*` pide retirarse y etiquetarla la expondría más, se le quita la etiqueta y se cierra sin ninguna. El historial de eventos del issue en GitHub sigue mostrando los cambios: eso no lo controlamos.
9. **Límite conocido: GitHub no comprueba la competencia.** Cualquiera con permiso de triaje o escritura puede poner o quitar etiquetas. Por eso vale la condición 4: sin comentario de motivo, no hay resolución.
10. **Orden de fusión.** Este texto enlaza a [Puerto seguro](PUERTO-SEGURO.md) (#179); no se fusiona antes que él.

## Para crear las etiquetas (solo tras la decisión)
```
gh label create "estado:recibido"    --color ededed --description "Aportación recibida, sin revisar"
gh label create "estado:en-revision" --color fbca04 --description "Aportación en revisión"
gh label create "estado:aceptado"    --color 0e8a16 --description "Aportación aceptada"
gh label create "estado:rechazado"   --color b60205 --description "Aportación no aceptada (califica la aportación, no a la persona)"
gh label create "estado:retirado"    --color 5319e7 --description "Aportación retirada por su autor"
```
