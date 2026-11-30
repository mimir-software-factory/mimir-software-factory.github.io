# Checklist de avaliação de LLMs

Um conjunto de avaliação é a diferença entre um demo e um sistema. Construa antes de ajustar.

## 1. Design do conjunto de testes
- [ ] Os casos vêm de pedidos reais de usuários, não de exemplos inventados
- [ ] Casos difíceis são incluídos de propósito
- [ ] Cada caso tem um resultado esperado ou rubrica clara
- [ ] O conjunto cobre todos os idiomas e tipos de entrada suportados

## 2. Pontuação
- [ ] A pontuação é definida antes da primeira execução
- [ ] Checagens binárias são usadas quando possível
- [ ] Revisão humana é usada para qualidade subjetiva
- [ ] As pontuações são armazenadas com a versão do prompt e do modelo

## 3. Regressão
- [ ] Toda mudança é comparada com a versão anterior
- [ ] Uma regressão bloqueia o release, não apenas alerta
- [ ] Custo e latência são acompanhados junto da qualidade

## 4. Gate de release
- [ ] O limite de qualidade é acordado com o dono do negócio
- [ ] Existe um caminho de rollback
- [ ] Uma amostra das saídas de produção é revisada semanalmente
- [ ] Mudanças nas entradas ou saídas disparam uma nova execução

## Sinais de alerta
- Um único demo de caminho feliz usado como evidência
- Nenhuma linha de base armazenada
- Qualidade julgada apenas por quem escreveu o prompt
- Nenhum teto de custo

Mímir Software Factory · mimir-software-factory.github.io
