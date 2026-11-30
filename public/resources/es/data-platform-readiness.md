# Checklist de preparación de plataforma de datos

Doce preguntas que indican si un lakehouse o warehouse sobrevive su primer año.
Responde sí, no o desconocido. Desconocido es un hallazgo.

## Responsabilidad y presupuesto
1. ¿Existe un dueño nombrado de la plataforma, no un comité?
2. ¿El presupuesto cubre la operación, no solo la construcción?
3. ¿Existe una definición documentada de quién usa la plataforma?

## Modelado y semántica
4. ¿Las entidades centrales del negocio están definidas una vez, en un solo lugar?
5. ¿Hay claves y granularidad acordadas para los hechos principales?
6. ¿Existe una regla para agregar nuevas fuentes?

## Calidad y operaciones
7. ¿Los pipelines fallan de forma visible, con un responsable notificado?
8. ¿Hay pruebas de frescura, volumen y cambio de esquema?
9. ¿Existe un runbook para las tres fallas más probables?

## Costo y cambio
10. ¿Existe un modelo de costo por carga de trabajo o equipo?
11. ¿Se puede retirar una fuente sin romper consumidores?
12. ¿Las decisiones de arquitectura están registradas, con los trade-offs?

## Puntuación
- 10 a 12 sí: la plataforma puede crecer con el equipo.
- 6 a 9 sí: corrige las brechas antes de agregar cargas.
- 0 a 5 sí: empieza con un alcance menor y un responsable.

Mímir Software Factory · mimir-software-factory.github.io
