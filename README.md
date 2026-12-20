# Davi Lima · Site comercial

Site estático em português, feito com HTML, CSS e JavaScript nativos. Não exige servidor de aplicação, banco de dados, instalação de pacotes ou serviços pagos. Os recursos usam caminhos relativos para funcionar em subdiretórios.

## Publicar no GitHub Pages

1. Crie um repositório público no GitHub.
2. Envie **o conteúdo desta pasta** para a raiz do repositório, incluindo a pasta `assets` e o arquivo oculto `.nojekyll`.
3. Em **Settings → Pages → Build and deployment**, selecione **Deploy from a branch**.
4. Selecione a branch principal e a pasta `/(root)`. Salve e aguarde a publicação.
5. Abra o endereço exibido pelo GitHub Pages e confira a navegação, as imagens e a adesão.

O site funciona sem etapa de build. Também pode ser enviado a outra hospedagem de arquivos estáticos com HTTPS.

## Contato

O telefone recebido no briefing parece incompleto. O botão de contato abre uma janela informativa até que o número seja confirmado. Depois, edite somente `config.js` e preencha `whatsapp` com o número internacional completo, somente dígitos, incluindo 55 e DDD. O site abre o WhatsApp com a mensagem configurada. Confira o destino antes de divulgar.

## Endereço e SEO

Depois de conhecer o endereço público, opcionalmente execute com Node.js:

```sh
node tools/configure-seo.cjs https://usuario.github.io/repositorio/
```

O comando atualiza o endereço canônico e os metadados sociais, além de gerar `sitemap.xml` e atualizar `robots.txt`. Envie os arquivos alterados ao repositório. O endereço de publicação precisa ser conhecido para gerar URLs absolutas corretas. Sem essa etapa, o site funciona com os metadados relativos iniciais.

## Organização

- `index.html` contém a apresentação e os conteúdos.
- `styles.css` contém a interface responsiva e as animações.
- `app.js` contém navegação, simulador, contato e interação da trajetória.
- `config.js` centraliza o WhatsApp.
- `privacidade.html` descreve o tratamento de dados desta implementação.
- `assets/` reúne as imagens, o ícone próprio e a fonte local.
- `tools/` contém o utilitário opcional de SEO.

## Observações comerciais

O link de adesão preserva `https://green.igreenenergy.com.br/?id=34685`. O site não recebe documentos, pagamentos ou solicitações de adesão. A calculadora é ilustrativa e não constitui proposta.

O SVG indicado no briefing retornou bloqueio de acesso. A interface usa identificação textual iGreen Energy, sem reproduzir o símbolo oficial. Substitua pela marca oficial autorizada quando o arquivo estiver disponível, preservando suas proporções. O retrato fornecido foi recortado e convertido para WebP, sem regeneração facial.

## Fontes

- [iGreen Energy](https://igreenenergy.com.br/) — apresentação institucional, trajetória, soluções e aplicativo.
- [ANEEL · Geração distribuída](https://www.gov.br/aneel/pt-br/assuntos/geracao/geracao-distribuida) — compensação de energia.
- [Ministério de Minas e Energia · Mercado livre](https://www.gov.br/mme/pt-br/assuntos/secretarias/secretaria-nacional-energia-eletrica/mais-noticias/mercado-livre-de-energia-entenda-como-funciona-a-migracao-e-as-regras-para-contratacao-de-energia/) — enquadramento e migração.
- [Imagem solar ilustrativa](https://images.unsplash.com/photo-1509391366360-2e959784a276) · [Licença Unsplash](https://unsplash.com/license).
- Imagens ilustrativas de [residência](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0), [mercado](https://images.unsplash.com/photo-1542838132-92c53300491e) e [restaurante](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4), sob a licença Unsplash.
- [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) — fonte sob SIL Open Font License, incluída em `assets/OFL-Manrope.txt`.
- Retrato de Davi Lima fornecido no briefing.

As condições comerciais e a disponibilidade devem ser verificadas na plataforma oficial antes de cada adesão.
