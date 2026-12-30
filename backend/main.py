import json
from collections.abc import AsyncIterator
from typing import Literal

from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, field_validator

from ia import ErroIA, gerar_resposta

app = FastAPI(title="Assistente de Help Desk")


class MensagemChat(BaseModel):
    role: Literal["user", "assistant"]
    content: str

    @field_validator("content")
    @classmethod
    def validar_conteudo(cls, valor: str) -> str:
        conteudo = valor.strip()
        if not conteudo:
            raise ValueError("O conteúdo da mensagem não pode estar vazio.")
        return conteudo


class ChatRequest(BaseModel):
    historico: list[MensagemChat]

    @field_validator("historico")
    @classmethod
    def validar_historico(cls, valor: list[MensagemChat]) -> list[MensagemChat]:
        if not valor:
            raise ValueError("O histórico da conversa não pode estar vazio.")
        return valor


def evento_stream(tipo: str, **dados: str) -> str:
    conteudo = json.dumps({"tipo": tipo, **dados}, ensure_ascii=False)
    return f"data: {conteudo}\n\n"


@app.post("/api/chat")
async def chat(request: ChatRequest) -> StreamingResponse:
    async def transmitir() -> AsyncIterator[str]:
        try:
            historico = [
                mensagem.model_dump() for mensagem in request.historico
            ]
            async for trecho in gerar_resposta(historico):
                yield evento_stream("trecho", conteudo=trecho)
            yield evento_stream("fim")
        except ErroIA as erro:
            yield evento_stream("erro", mensagem=str(erro))

    return StreamingResponse(
        transmitir(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
