---
name: exemplo_boas_vindas
description: Uma skill de exemplo que demonstra como ensinar o agente a realizar uma tarefa específica.
---

# Exemplo de Skill: Boas Vindas e Verificação

Esta skill ensina o agente a verificar o projeto e dar boas vindas ao usuário. É um exemplo didático para entender como as skills do Antigravity funcionam.

## Instruções

Sempre que o usuário pedir para verificar o status do projeto ou "rodar o exemplo de skill", siga estes passos rigorosamente:

1.  **Analise o estado atual**:
    - Verifique se o arquivo `package.json` existe.
    - Verifique se a pasta `node_modules` existe.

2.  **Execute uma verificação simples**:
    - Se `node_modules` não existir, sugira rodar `npm install`.
    - Se existir, diga que o ambiente parece configurado.

3.  **Dê os parabéns**:
    - Finalize com uma mensagem amigável parabenizando o usuário por estar explorando o Antigravity.
    - Use um emoji de foguete 🚀.

## Exemplo de Resposta Esperada

"Olá! Executei a skill de exemplo.
✅ package.json encontrado.
✅ Dependências parecem instaladas.
Parabéns por configurar seu projeto! 🚀"
