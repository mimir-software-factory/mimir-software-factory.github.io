# Modelo de contrato de dados

Um acordo curto entre o time que produz um conjunto de dados e os times que o consomem.

## Conjunto de dados
- Nome:
- Dono (time e pessoa):
- Consumidores:
- Frequência de atualização e latência esperada:

## Schema e semântica
- Colunas, tipos e nulabilidade:
- Chave primária e granularidade:
- Unidades e fuso horário:
- Definições para campos ambíguos:

## Regras de qualidade
- Atualidade: os dados não são mais antigos que ...
- Volume: contagem de linhas dentro de ... da média recente
- Unicidade: a chave é única
- Completude: campos obrigatórios preenchidos em ...

## Gestão de mudanças
- Mudanças disruptivas anunciadas ... dias antes
- Janela de descontinuação: ... dias
- Caminho de migração:
- Contato para incidentes:

## Escalonamento
- Severidade 1 (dado ausente ou errado): contato e tempo de resposta
- Severidade 2 (degradado): contato e tempo de resposta

Mímir Software Factory · mimir-software-factory.github.io
