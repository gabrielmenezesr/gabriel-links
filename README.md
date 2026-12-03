# Gabriel Links

Cartão de visitas digital de Gabriel Menezes. Reúne o site institucional da BMC Capital Partners, o portfólio público no GitHub e os links profissionais e sociais.

**[Abrir a demonstração no GitHub Pages](https://gabrielmenezesr.github.io/gabriel-links/)**

## Recursos

- HTML, CSS e JavaScript puros, sem dependências de código, compilação ou rastreadores.
- Layout responsivo, navegação por teclado, foco visível e suporte à preferência por menos movimento.
- Tema escuro por padrão, com opção de tema claro salva no navegador.
- Botão para copiar o endereço público e avatar do GitHub com iniciais de reserva.

## Estrutura

| Arquivo | Finalidade |
| --- | --- |
| index.html | Perfil, links e metadados da página |
| style.css | Layout, temas e estilos de foco |
| script.js | Tema, cópia do link, avatar e ano do rodapé |
| favicon.svg | Monograma GM |
| .gitignore | Arquivos locais do sistema operacional |
| .nojekyll | Publicação direta dos arquivos estáticos no GitHub Pages |
| LICENSE | Licença MIT |
| README.md | Documentação do projeto |

## Como rodar localmente

Abra o arquivo index.html no navegador ou execute o comando abaixo na raiz do projeto, com Python instalado.

    python -m http.server 8000 --bind 127.0.0.1

Acesse [http://localhost:8000/](http://localhost:8000/) ou [http://127.0.0.1:8000/](http://127.0.0.1:8000/). O botão de copiar compartilha o endereço público configurado em index.html.

## Licença

O código é distribuído sob a [licença MIT](LICENSE).
