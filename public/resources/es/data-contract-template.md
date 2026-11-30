# Plantilla de contrato de datos

Un acuerdo corto entre el equipo que produce un conjunto de datos y los equipos que lo consumen.

## Conjunto de datos
- Nombre:
- Dueño (equipo y persona):
- Consumidores:
- Frecuencia de actualización y latencia esperada:

## Esquema y semántica
- Columnas, tipos y nulabilidad:
- Clave primaria y granularidad:
- Unidades y zona horaria:
- Definiciones para campos ambiguos:

## Reglas de calidad
- Frescura: los datos no tienen más de ...
- Volumen: conteo de filas dentro de ... del promedio reciente
- Unicidad: la clave es única
- Completitud: campos obligatorios completos en ...

## Gestión de cambios
- Cambios disruptivos anunciados ... días antes
- Ventana de retiro: ... días
- Ruta de migración:
- Contacto para incidentes:

## Escalamiento
- Severidad 1 (dato ausente o incorrecto): contacto y tiempo de respuesta
- Severidad 2 (degradado): contacto y tiempo de respuesta

Mímir Software Factory · mimir-software-factory.github.io
