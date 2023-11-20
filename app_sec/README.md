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

## ------------------------------------------------------------
## ------------------------------------------------------------
