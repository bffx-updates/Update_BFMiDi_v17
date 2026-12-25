# Texturas do MODO PALCO

As imagens do visual **Metal, couro e luz** (opção `materials`, ligada de
fábrica; CSS no fim do `webApp/stage.css`). Vão **só para os apps e o site**,
copiadas como `stage_tex/` ao lado do editor pelos mesmos scripts que levam a
galeria `stage_bg/` e as fontes `stage_fonts/`. Nunca vão para o `data/` (a
LittleFS do pedal): o `webApp/build.mjs` apaga uma `data/stage_tex` que apareça.

Sem esta pasta o palco abre do mesmo jeito, só que com os degradês lisos: cada
textura fica por cima de uma cor que já serve sozinha.

| Arquivo | Material | De onde vem | Onde aparece |
|---|---|---|---|
| `brushed.webp` | aço escovado | [ambientCG Metal009](https://ambientcg.com/a/Metal009) | chapas, teclas pintadas, barra de cima |
| `coat.webp` | pintura eletrostática | [ambientCG Metal027](https://ambientcg.com/a/Metal027) | fundo do palco, janelas, cartão de pedal |
| `rubber.webp` | borracha | [ambientCG Rubber004](https://ambientcg.com/a/Rubber004) | sola do cartão de pedal |
| `knob.webp` | tampa torneada e borda serrilhada | calculada por script | knobs |
| `screw.webp` | parafuso Allen | calculado por script | cantos do cartão do efeito |
| `tolex.webp` | couro de amplificador | calculado por script | cartão do amplificador, da captura e da caixa |
| `cloth.webp` | tela de amplificador | calculada por script | faixa de baixo do mesmo cartão |

## Licença

Os três materiais do [ambientCG](https://ambientcg.com) são **Creative Commons
CC0 1.0** (domínio público: uso comercial e modificação livres, sem obrigação de
crédito). Os outros quatro são nossos. Textura nova só entra com licença que
permita uso comercial e redistribuição (CC0 ou equivalente).

## Como refazer

São **cópias** das do BFX VIEW (`BFX_VIEW/public/stage_tex/`), onde moram os
mapas originais e os scripts. Mudou lá e quer aqui: copie o arquivo.

```bash
cd BFX_VIEW
python3 dev/build_stage_tex.py dev/stage_tex_src public/stage_tex   # aço, pintura, borracha
python3 dev/build_stage_parts.py public/stage_tex                   # knob, parafuso, couro, tela
```
