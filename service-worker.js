// ==========================================
// BRAWLCAJU - SERVICE WORKER
// ==========================================

// RECEBER NOTIFICAÇÕES PUSH
self.addEventListener("push", function(event) {
    let dados = {
        titulo: "Brawlcaju",
        mensagem: "Você tem um novo aviso!"
    };

    if (event.data) {
        try {
            dados = event.data.json();
        } catch (erro) {
            console.error("Erro ao ler notificação:", erro);
        }
    }

    const opcoes = {
        body: dados.mensagem,
        icon: "./logo.png",
        badge: "./logo.png",
        vibrate: [200, 100, 200],
        data: {
            url: dados.url || "./index.html"
        }
    };

    event.waitUntil(
        self.registration.showNotification(
            dados.titulo || "Brawlcaju",
            opcoes
        )
    );
});

// ABRIR O SITE AO CLICAR NA NOTIFICAÇÃO
self.addEventListener("notificationclick", function(event) {
    event.notification.close();

    event.waitUntil(
        clients.openWindow("./index.html")
    );
});