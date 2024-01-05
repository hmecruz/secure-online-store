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

Após análise dos resultados demonstrados em reunião geral dos elementos do grupo de trabalho, foram selecionadas diversas vulnerabilidades para correção primária/prioritária:

*Nota:* *O símbolo \* indica que vulnerabilidades (problema) está correlacionado de certa forma.*

- 4.0.2-2.1.5 
- 4.0.2-5.2.5 *
- 4.0.2-5.2.8 *
- 4.0.2-5.5.1 *
- 4.0.2-8.2.1
- 4.0.2-8.3.4
- 4.0.2-12.1.1
- 4.0.2-13.2.2
- 4.0.2-14.2.2
- 4.0.2-14.3.2 *
- 4.0.2-14.4.3  

Para além destas vulnerabilidades primárias, foram selecionadas algumas vulnerabilidades extra para efetuar correção "secundária":

- 4.0.2-2.1.1
- 4.0.2-2.1.2
- 4.0.2-2.1.7
- 4.0.2-2.1.8
- 4.0.2-2.1.12
- 4.0.2-3.2.3 *
- 4.0.2-3.3.1 *
- 4.0.2-3.4.1
- 4.0.2-3.4.2
- 4.0.2-3.4.3
- 4.0.2-3.4.4
- 4.0.2-5.1.5
- 4.0.2-8.3.3
- 4.0.2-14.3.3
- 4.0.2-14.4.2
- 4.0.2-14.4.5
- 4.0.2-14.4.6

## ----------------------------------------------------
## Resultados de Auditoria
![Resultado da Auditoria: Validity Percentage](./analysis/ASVS%20Results.png)
*Figura 1: Resultado da Auditoria: Validity Percentage*

![Resultado da Auditoria: Results Tabel](./analysis/ASVS%20Results%20Tab.png)
*Figura 2: Resultado da Auditoria: Results Tabel*

## ----------------------------------------------------
## Recursos e Ferramentas Automáticas de Auditoria
- **ASVS CheckList:** compatível com ASVS version 4.0.2, em [https://github.com/shenril/owasp-asvs-checklist](https://github.com/shenril/owasp-asvs-checklist)
- **Revisão e Análise Manual de código fonte.**
- **Ferramentas de pesquisa automática (automatic penetration tests):**
- **OWASP ZAP (Zed Attack Proxy):** ferramenta de segurança open source para testar a segurança de aplicações web, para identificar vulnerabilidades no decorrer do desenvolvimento.  
- **Bandit:** ferramenta de segurança open source focada em identificar vulnerabilidades em código Python, analisando o código fonte relativamente a boas práticas, potenciais vulnerabilidades.
- **Snyk:** ferramenta de segurança que identifica vulnerabilidades em bibliotecas de software open-source, com suporte para diversas linguagens de programação, oferecendo ainda soluções para mitigar os riscos inerentes a detecções.
- **Nikto:** ferramenta de código aberto que testa a segurança de servidores web, identificando potenciais vulnerabilidades e/ou configurações incorretas.
- **Safety:** ferramenta para Python developers que verifica e alerta sobre possíveis vulnerabilidades em bibliotecas 3rd party, melhorando a segurança informática em projetos desenvolvidos com Python.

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
