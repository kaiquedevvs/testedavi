# Diagnóstico da versão anterior

Inspeção da cópia local e dos arquivos públicos do repositório testedavi, obtidos antes do redesign.

| Item | Situação encontrada | Correção |
| --- | --- | --- |
| HTML | 1.245.615 bytes, CSS e recursos em Base64 incorporados | HTML externo ao CSS, com 25.117 bytes na versão entregue |
| Estilos | A página principal usava estilos internos, enquanto a privacidade referenciava styles.css | styles.css é a fonte única de estilos das duas páginas |
| Imagens | Retrato incorporado duas vezes no HTML; arquivos locais também existiam | Retrato único em arquivo WebP, reutilizado por caminho relativo |
| Fotografias | Imagens de público com 900 × 600; solar com 1440 × 959 | Imagens anteriores preservadas quando úteis, nova imagem aérea de 1800 × 1349 e variantes responsivas |
| Fonte | Manrope incorporada e arquivo TTF disponível | WOFF2 local com licença incluída |
| Marca | Identificação textual no cabeçalho | Assinatura visual extraída da apresentação institucional consultada, sujeita à confirmação de autorização |
| Movimento | Observação limitada a alguns elementos, sem abertura institucional | Abertura curta por sessão, revelações por tipo de elemento e preferência por movimento reduzido |
| Soluções | Lista de detalhes expansíveis | Abas com imagem, descrição e ação por modalidade |
| WhatsApp | Configuração vazia | Mantida centralizada e pendente de confirmação |
| Hospedagem | Repositório público com arquivos na raiz | Caminhos relativos e pacote sem pastas para facilitar o upload |
| SEO | Ferramenta de configuração presente na raiz publicada | Utilitário opcional atualizado para a nova estrutura |

A cópia anterior do repositório foi preservada separadamente. Nenhuma alteração foi publicada.
