# Checklist de evaluación de LLM

Un conjunto de evaluación es la diferencia entre un demo y un sistema. Constrúyelo antes de ajustar.

## 1. Diseño del conjunto de pruebas
- [ ] Los casos vienen de solicitudes reales, no de ejemplos inventados
- [ ] Los casos difíciles se incluyen a propósito
- [ ] Cada caso tiene un resultado esperado o una rúbrica clara
- [ ] El conjunto cubre todos los idiomas y tipos de entrada soportados

## 2. Puntuación
- [ ] La puntuación se define antes de la primera ejecución
- [ ] Se usan chequeos binarios cuando es posible
- [ ] Se usa revisión humana para la calidad subjetiva
- [ ] Las puntuaciones se guardan con la versión del prompt y del modelo

## 3. Regresión
- [ ] Cada cambio se compara con la versión anterior
- [ ] Una regresión bloquea el release, no solo alerta
- [ ] El costo y la latencia se siguen junto con la calidad

## 4. Gate de release
- [ ] El umbral de calidad se acuerda con el dueño del negocio
- [ ] Existe una ruta de rollback
- [ ] Se revisa semanalmente una muestra de salidas de producción
- [ ] Cambios en las entradas o salidas disparan una nueva ejecución

## Señales de alerta
- Un solo demo de camino feliz usado como evidencia
- Ninguna línea base guardada
- Calidad juzgada solo por quien escribió el prompt
- Ningún techo de costo

Mímir Software Factory · mimir-software-factory.github.io
