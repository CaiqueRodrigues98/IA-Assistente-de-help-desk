import os
from collections.abc import AsyncIterator

import httpx
from ollama import AsyncClient, ResponseError

MODELO_OLLAMA = os.getenv("OLLAMA_MODEL", "llama3.2")
CLIENTE_OLLAMA = AsyncClient()

PROMPT_SISTEMA = (
    "Você é um assistente de help desk. Responda sempre em português, "
    "com passos curtos e fazendo uma pergunta por vez. Não invente informações. "
    "Se não souber resolver, sugira abrir um chamado; não tente abrir o chamado."
)


class ErroIA(Exception):
    """Erro conhecido ao consultar o provedor de IA."""


async def gerar_resposta(
    historico: list[dict[str, str]],
) -> AsyncIterator[str]:
    mensagens = [
        {"role": "system", "content": PROMPT_SISTEMA},
        *historico,
    ]

    try:
        partes = await CLIENTE_OLLAMA.chat(
            model=MODELO_OLLAMA,
            messages=mensagens,
            stream=True,
        )
        async for parte in partes:
            if parte.message.content:
                yield parte.message.content
    except httpx.TransportError as erro:
        raise ErroIA(
            "Não foi possível conectar ao Ollama. Verifique se o Ollama está "
            "aberto e tente novamente."
        ) from erro
    except ResponseError as erro:
        raise ErroIA(f"O Ollama não conseguiu gerar a resposta: {erro.error}") from erro
