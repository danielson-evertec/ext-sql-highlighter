Instruções rápidas para testar a extensão (Chrome/Edge):

1. Abra o Chrome ou Edge e vá para chrome://extensions/ (Edge: edge://extensions/).
2. Ative o "Modo de desenvolvedor".
3. Clique em "Carregar sem compactação" (Load unpacked) e selecione a pasta `ext-sql-highlighter` que foi criada.
4. Se você abrir o arquivo local (file://...), abra os detalhes da extensão e ative "Allow access to file URLs" (se necessário).
5. Na página do Tarefas DBA, clique no ícone da extensão e ative o checkbox "Ativar destaque". O código exibido no elemento com id `ctl00_ContentPlaceHolder1_grdTarefaDetails_CodeHighlighter1` será realçado.

Observações:
- O estado (ativado/desativado) é salvo usando chrome.storage.sync.
- Se o conteúdo for carregado dinamicamente, a extensão tenta aplicar o destaque em tentativas sucessivas enquanto o elemento não estiver presente.
- A cor do destaque pode ser escolhida no popup (valor padrão `#0b5394`).
- A extensão injeta um botão na própria página (apenas em páginas sob `http://sistemas/Script`) para ligar/desligar o destaque e escolher a cor rapidamente.
- Posso ajustar a lista de palavras ou a cor do destaque se desejar (informe as preferências).