# Relatório de testes

## Verificações realizadas

Testes locais em Microsoft Edge headless com Playwright, servindo o site em HTTP no caminho `/site/` para simular um repositório do GitHub Pages.

| Verificação | Resultado |
| --- | --- |
| Larguras 320, 375, 390, 430, 768, 1024, 1280, 1440 e 1920 px | Sem rolagem horizontal detectada |
| Imagens e fonte local | Carregadas nas nove larguras |
| Links internos | Destinos encontrados |
| Links de adesão | Todos preservam o endereço com `id=34685` |
| Erros JavaScript | Nenhum erro de página observado na verificação de larguras |
| Menu mobile | Abre, navega e fecha com Escape |
| Soluções | Expansão de detalhes verificada |
| Trajetória | Seleção de ano verificada |
| Simulador | R$ 500 × 12% = R$ 60 mensais e R$ 720 anuais |
| Contato | Janela informativa abre e fecha com Escape |
| Privacidade | Página acessível em subdiretório |
| SEO opcional | Geração repetida de sitemap e metadados validada em cópia de teste |

As seções foram renderizadas e revisadas visualmente. A navegação e os controles usam elementos HTML nativos e estados de foco visíveis.

## Limitações

- O número de WhatsApp aguarda confirmação. A abertura de uma conversa real não foi testada.
- A URL de adesão foi preservada e verificada no HTML. A ferramenta de consulta não conseguiu acessar a plataforma externa para validar a conclusão do cadastro.
- O SVG oficial indicado retornou bloqueio de acesso. A identificação textual está disponível para substituição posterior pela marca autorizada.
- Lighthouse e condições reais de rede móvel não foram medidos. Recomenda-se executar Lighthouse no endereço publicado e verificar a experiência em um dispositivo real.
