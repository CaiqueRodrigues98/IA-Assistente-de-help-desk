import asyncio

from fastapi import FastAPI
from pydantic import BaseModel, field_validator

app = FastAPI(title="Assistente de Help Desk")


class ChatRequest(BaseModel):
    mensagem: str

    @field_validator("mensagem")
    @classmethod
    def validar_mensagem(cls, valor: str) -> str:
        mensagem = valor.strip()
        if not mensagem:
            raise ValueError("A mensagem não pode estar vazia.")
        return mensagem


class ChatResponse(BaseModel):
    resposta: str


@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest) -> ChatResponse:
    await asyncio.sleep(1.5)

    mensagem = request.mensagem.casefold()
    if "senha" in mensagem:
        resposta = (
            "Para redefinir sua senha, acesse a opção 'Esqueci minha senha' "
            "na tela de login."
        )
    elif "vpn" in mensagem:
        resposta = (
            "Para se conectar à VPN, confirme que sua internet está funcionando "
            "e entre usando suas credenciais corporativas."
        )
    elif "impressora" in mensagem:
        resposta = (
            "Verifique se a impressora está ligada, conectada à rede e se há "
            "papel. Depois, tente imprimir novamente."
        )
    else:
        resposta = (
            "Ainda não tenho uma orientação específica para isso. "
            "Tente perguntar sobre senha, VPN ou impressora."
        )

    return ChatResponse(resposta=resposta)
