document.addEventListener('DOMContentLoaded', function () {
    var checkbox = document.getElementById('toggle');
    var status = document.getElementById('status');

    function updateStatus(enabled) {
        status.textContent = enabled ? 'Ativado' : 'Desativado';
    }

    chrome.storage.sync.get({ sqlHighlighterEnabled: false }, function (res) {
        checkbox.checked = res.sqlHighlighterEnabled;
        updateStatus(res.sqlHighlighterEnabled);
    });

    checkbox.addEventListener('change', function () {
        var enabled = checkbox.checked;
        chrome.storage.sync.set({ sqlHighlighterEnabled: enabled }, function () {
            updateStatus(enabled);
            // manda mensagem para a aba ativa para aplicar imediatamente
            chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
                tabs.forEach(function (t) {
                    chrome.tabs.sendMessage(t.id, { type: 'toggle', enabled: enabled });
                });
            });
        });
    });
});