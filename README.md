# 2nd-project-group_26

# Projeto Nº2 - Segurança Informática de nas Organizações

Este repositório contém a continuação do [projeto](https://github.com/detiuaveiro/1st-project-group_26) de desenvolvimento de um website no estilo de loja online, que aborda a segurança informática. O objetivo do projeto é a venda de merchandise do Departamento de Eletrónica, Telecomunicações e Informática da Universidade de Aveiro, utilizando conceitos adquiridos durante a Unidade Curricular de Segurança Informática e Nas Organizações.


## Descrição do Projeto

Resumo/Introdução sobre conceitos abordados e metodologia.

## Autores do Projeto

Este projeto foi realizado por um grupo de quatro pessoas com os seguintes objetivos:
- Consolidar conceitos adquiridos em Segurança Informática e nas Organizações.
- Desenvolver capacidades de detecção e prevenção de **CWE**.
- Realizar análise e auditoria de falhas, erros e exposições a ataques.
- Avaliar potenciais impactos da exploração maliciosa dos resultados obtidos na análise e auditoria da solução.

**Autores:**
- [João Pedro Nunes Vieira, NºMec.: 50458](https://github.com/JoaoPNVieira)
- [José Miguel Guardado Silva, NºMec.: 103248](https://github.com/JosMSilva)
- [Henrique Miguel Escudeiro Cruz, NºMec.: 103442](https://github.com/hmecruz)
- [Luís Manuel Trindade Diogo, NºMec.: 108668](https://github.com/luisdiogo12)


## Auditoria e Correções em Concordancia com ASVS

## ----------------------------------------------------
## ----------------------------------------------------

## Instalação
Para executar o projeto, siga os seguintes passos:

1. Clonar este repositorio

2. Instalar Node.js

- linux:
```bash
sudo apt install nodejs
```
- windows:
```bash
winget install -e --id OpenJS.NodeJS
```

3. Instalar as dependências
```bash
/app>npm install
```

4. Criar o virtual environment
```bash
/app/backend>python3 -m venv venv
```

5. Ativar virtual environment
- power shell:
```bash
/app/backend>venv\Scripts\activate
```
- cmd:
```bash
/app/backend>venv\Scripts\activate.bat
```
- linux:
```bash
/app/backend>source venv/bin/activate
```

6. Instalar as dependências
```bash
/app/backend>pip install -r requirements.txt
```

7. Executar o backend
```bash
/app/backend>python3 app.py
```

8. Executar o frontend
```bash
/app>npm start
```
9. Abrir o browser e navegar para `http://localhost:3000`
