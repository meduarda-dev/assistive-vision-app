from contextlib import asynccontextmanager
from fastapi import FastAPI, File, UploadFile, HTTPException
from ultralytics import YOLO
from PIL import Image
import io
from collections import Counter
from deep_translator import GoogleTranslator

model = None
# Instancia o tradutor uma vez para reaproveitar
tradutor = GoogleTranslator(source='en', target='pt')

@asynccontextmanager
async def lifespan(app: FastAPI):
    global model
    print("Iniciando carregamento do modelo YOLOv8n...")
    model = YOLO("yolov8n.pt")
    print("Modelo carregado com sucesso!")
    yield
    print("Limpando recursos...")
    model = None

app = FastAPI(title="Assistive Vision API", lifespan=lifespan)

@app.post("/detect")
async def detect_objects(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="O arquivo enviado não é uma imagem válida.")

    try:
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        
        results = model.predict(image, verbose=False)
        
        objetos_detectados_en = []
        
        # Extrai as classes em inglês
        for box in results[0].boxes:
            class_id = int(box.cls[0].item())
            class_name = model.names[class_id]
            objetos_detectados_en.append(class_name)

        # Se não achou nada, retorna direto
        if not objetos_detectados_en:
            return {"texto_tts": "Nenhum objeto detectado.", "dados_brutos": {}}

        # Conta as ocorrências. Ex: {'chair': 4, 'tv': 1}
        contagem = Counter(objetos_detectados_en)
        
        # Monta a frase em inglês para o tradutor. Ex: "4 chairs, 1 tv"
        # O plural em inglês (adicionar 's') ajuda o tradutor a ser mais preciso, 
        # mesmo que algumas palavras em inglês tenham plurais irregulares, o Google entende.
        frases_en = []
        for obj, qtd in contagem.items():
            if qtd == 1:
                frases_en.append(f"1 {obj}")
            else:
                frases_en.append(f"{qtd} {obj}s")
                
        texto_em_ingles = ", ".join(frases_en)
        
        # Realiza a tradução automatizada de tudo de uma só vez
        texto_em_portugues = tradutor.translate(texto_em_ingles)

        return {
            "texto_tts": texto_em_portugues,
            "dados_brutos": dict(contagem)
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro interno ao processar a imagem: {str(e)}")