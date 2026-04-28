## Informações importantes do Dockerfile

O pytorch na versão de CPU é mais leve que a versão completa, caso queira usar é só colocar esse trecho no Dockerfile que altera o modo de instalação do pytorch

```dockerfile
# Usando uma imagem slim do Python 3.11 para ser mais leve
FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Instala bibliotecas do sistema essenciais para o OpenCV rodar
RUN apt-get update && apt-get install -y \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# Define o diretório de trabalho no container
WORKDIR /app

# Copia e instala as dependências primeiro para aproveitar o cache de camadas do Docker
COPY requirements.txt .
# Instala o PyTorch na versão CPU (muito mais leve) antes do requirements,
# para evitar que o Docker baixe a versão para Placa de Vídeo de 8GB.
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu && \
    pip install --no-cache-dir -r requirements.txt

# Copia o restante do código
COPY . .

# Expõe a porta que o FastAPI usará
EXPOSE 8000

# Comando para iniciar o servidor Uvicorn
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```