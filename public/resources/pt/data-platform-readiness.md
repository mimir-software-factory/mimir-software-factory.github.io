# Checklist de prontidão de plataforma de dados

Doze perguntas que indicam se um lakehouse ou warehouse sobrevive ao primeiro ano.
Responda com sim, não ou desconhecido. Desconhecido é um achado.

## Responsabilidade e orçamento
1. Existe um dono nomeado da plataforma, não um comitê?
2. O orçamento cobre a operação, não apenas a construção?
3. Existe uma definição documentada de quem usa a plataforma?

## Modelagem e semântica
4. As entidades centrais do negócio estão definidas uma vez, em um só lugar?
5. Existem chaves e granularidade acordadas para os fatos principais?
6. Existe uma regra para adicionar novas fontes?

## Qualidade e operações
7. Os pipelines falham de forma visível, com um responsável notificado?
8. Existem testes de atualidade, volume e mudança de schema?
9. Existe um runbook para as três falhas mais prováveis?

## Custo e mudança
10. Existe um modelo de custo por carga de trabalho ou time?
11. Uma fonte pode ser descontinuada sem quebrar consumidores?
12. As decisões de arquitetura estão registradas, com os trade-offs?

## Pontuação
- 10 a 12 sim: a plataforma pode crescer com o time.
- 6 a 9 sim: corrija as lacunas antes de adicionar cargas.
- 0 a 5 sim: comece com escopo menor e um responsável.

Mímir Software Factory · mimir-software-factory.github.io
