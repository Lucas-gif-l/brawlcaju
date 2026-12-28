// ==========================================
// BRAWLCAJU - SISTEMA PRINCIPAL
// ==========================================


// 1. CONEXÃO COM SUPABASE

const SUPABASE_URL = "https://dfawtsuepnmaphfewkdx.supabase.co";

const SUPABASE_KEY = "sb_publishable_hWEFhWr4D5-HTKit05yzzQ_i6kDRuKf";
// CHAVE PÚBLICA DAS NOTIFICAÇÕES PUSH
const VAPID_PUBLIC_KEY = "BElFHyZLyNqyUUknWqZgzZAJ9E-h1lYRWGz3RKFUQ8h9lH7Hj8SfD2FEXgpFa9m0uUREt6yclQo6twGRJU2Q7Kg";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// 2. ELEMENTOS DO SITE

const intro = document.getElementById("intro");
const login = document.getElementById("login");
const dashboard = document.getElementById("dashboard");

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginButton = document.getElementById("loginButton");
const togglePassword = document.getElementById("togglePassword");
const seletorRankingBrawler = document.getElementById("seletorRankingBrawler");
const rankingBrawlerResultado = document.getElementById("rankingBrawlerResultado");
const rankingGeralResultado = document.getElementById("rankingGeralResultado");

const dashboardName = document.getElementById("dashboardName");
const dashboardRole = document.getElementById("dashboardRole");

const profileAvatarImage = document.getElementById("profileAvatarImage");
const profileAvatarLetter = document.getElementById("profileAvatarLetter");
const profilePhotoInput = document.getElementById("profilePhotoInput");

const overviewPage = document.getElementById("overviewPage");
const playersPage = document.getElementById("playersPage");
const invitesPage = document.getElementById("invitesPage");
const otherPage = document.getElementById("otherPage");
const rankingsPage = document.getElementById("rankingsPage");
const trofeusPage = document.getElementById("trofeusPage");
const competitionsPage = document.getElementById("competitionsPage");
const seletorJogadorTrofeus = document.getElementById("seletorJogadorTrofeus");


// LISTA DE TODOS OS BRAWLERS
const listaBrawlers = [
    "8-Bit", "Alli", "Amber", "Angelo", "Ash",
    "Barley", "Bea", "Belle", "Berry", "Bibi",
    "Bo", "Bolt", "Bonnie", "Brock", "Bull",
    "Buster", "Buzz", "Byron", "Carl", "Charlie",
    "Chester", "Chuck", "Clancy", "Colette", "Colt",
    "Cordelius", "Cosmo", "Crow", "Damian", "Darryl",
    "Doug", "Draco", "Dynamike", "Edgar", "El Primo",
    "Emz", "Eve", "Fang", "Finx", "Frank",
    "Gale", "Gene", "Gigi", "Glowy", "Gray",
    "Griff", "Grom", "Gus", "Hank", "Jacky",
    "Jae-Yong", "Janet", "Jessie", "Juju", "Kaze",
    "Kenji", "Kit", "Larry & Lawrie", "Leon", "Lily",
    "Lola", "Lou", "Lumi", "Maisie", "Mandy",
    "Max", "Meeple", "Meg", "Melodie", "Mico",
    "Mina", "Moe", "Mortis", "Mr. P", "Najia",
    "Nani", "Nita", "Nori", "Ollie", "Otis",
    "Pam", "Pearl", "Penny", "Pierce", "Piper",
    "Poco", "R-T", "Rey", "Rico", "Rosa",
    "Ruby", "Ruffs", "Sam", "Sandy", "Shade",
    "Shelly", "Sirius", "Spike", "Sprout", "Squeak",
    "Starr Nova", "Stu", "Surge", "Tara",
    "Thunder Frogs", "Tick", "Trunk", "Vince",
    "Wendy", "Willow", "Ziggy"
];
// SELETOR DE BRAWLERS DA MISSÃO DE 2K

const brawlerMissao2k = document.getElementById("brawlerMissao2k");

if (brawlerMissao2k) {
    listaBrawlers.forEach(brawler => {
        const option = document.createElement("option");
        option.value = brawler;
        option.textContent = brawler;
        brawlerMissao2k.appendChild(option);
    });
}
// CONTROLAR MISSÕES PELO DIA DA SEMANA

function atualizarMissoesDoDia() {
    const hoje = new Date().getDay();

    const missaoSegunda = document.querySelector(
        '[data-missao-dia="segunda"]'
    );

    const missaoTerca = document.querySelector(
        '[data-missao-dia="terca"]'
    );

    if (missaoSegunda) {
        missaoSegunda.style.display = hoje === 1 ? "block" : "none";
    }

    if (missaoTerca) {
        missaoTerca.style.display = hoje === 2 ? "block" : "none";
    }
}

atualizarMissoesDoDia();

if (seletorRankingBrawler) {
    listaBrawlers.forEach(brawler => {
        const option = document.createElement("option");
        option.value = brawler;
        option.textContent = brawler;
        seletorRankingBrawler.appendChild(option);
    });
}

// SELETOR DE BRAWLERS DO HISTÓRICO

const seletorHistoricoBrawler =
    document.getElementById("seletorHistoricoBrawler");

if (seletorHistoricoBrawler) {

    listaBrawlers.forEach(brawler => {

        const option = document.createElement("option");
        option.value = brawler;
        option.textContent = brawler;

        seletorHistoricoBrawler.appendChild(option);

    });

}

// CONSULTAR HISTÓRICO DE UM BRAWLER

if (seletorHistoricoBrawler) {

    seletorHistoricoBrawler.addEventListener("change", async () => {

        const brawler = seletorHistoricoBrawler.value;

        const resultado = document.getElementById(
            "resultadoHistoricoBrawler"
        );

        if (!brawler) {
            resultado.innerHTML =
                "<p>Selecione um Brawler para consultar.</p>";
            return;
        }

        resultado.innerHTML = "<p>Carregando histórico...</p>";

        try {

            const { data, error } = await supabaseClient
                .from("historico_trofeus")
                .select("jogador_nome, trofeus, temporada, encerrado_em")
                .eq("brawler_nome", brawler)
                .eq("tipo_registro", "brawler")
                .order("encerrado_em", { ascending: false });

            if (error) throw error;

            if (!data || data.length === 0) {
                resultado.innerHTML =
                    "<p>Nenhum histórico encontrado para esse Brawler.</p>";
                return;
            }

            const temporada = data[0].temporada;

            const ranking = data
                .filter(item => item.temporada === temporada)
                .sort((a, b) => b.trofeus - a.trofeus);

            resultado.innerHTML = `
                <h4>${brawler} — ${temporada}</h4>

                <div class="ranking-lista">
                    ${ranking.map((jogador, index) => `
                        <div class="ranking-item">
                            <strong>
                                ${index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : (index + 1) + "º"}
                            </strong>

                            <span>${jogador.jogador_nome}</span>

                            <strong>${jogador.trofeus} 🏆</strong>
                        </div>
                    `).join("")}
                </div>
            `;

        } catch (error) {

            console.error("Erro ao consultar histórico:", error);

            resultado.innerHTML =
                "<p>Não foi possível carregar o histórico.</p>";

        }

    });

}

// ==========================================
// SISTEMA DE TROFÉUS POR JOGADOR
// ==========================================

let jogadorSelecionadoTrofeus = null;

if (seletorJogadorTrofeus) {
    seletorJogadorTrofeus.addEventListener("change", async () => {

        const jogadorId = seletorJogadorTrofeus.value;

        if (!jogadorId) {
            jogadorSelecionadoTrofeus = null;
            return;
        }

        jogadorSelecionadoTrofeus = jogadorId;

        console.log("Jogador selecionado:", jogadorId);

       gerarCamposTrofeus();
await carregarTrofeusJogador();
    });
}
// ==========================================
// GERAR CAMPOS DE TROFÉUS DOS BRAWLERS
// ==========================================

const listaTrofeusBrawlers = document.getElementById("listaTrofeusBrawlers");



function gerarCamposTrofeus() {

    if (!listaTrofeusBrawlers) return;

    listaTrofeusBrawlers.innerHTML = "";

    listaBrawlers.forEach(brawler => {

        const campo = document.createElement("div");
        campo.className = "form-group trofeu-brawler";

        campo.innerHTML = `
            <div class="brawler-info">
                <img
                    src="./brawlers/${brawler.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png"
                    alt="${brawler}"
                    class="brawler-image"
                    onerror="this.style.display='none'"
                >
                <label>${brawler}</label>
            </div>

            <input
                type="number"
                min="0"
                placeholder="Quantidade de troféus"
                data-brawler="${brawler}"
            >
        `;

        listaTrofeusBrawlers.appendChild(campo);

    });
}
async function carregarTrofeusJogador() {
    if (!jogadorSelecionadoTrofeus) return;

    try {
        const caminho = `${jogadorSelecionadoTrofeus}/trofeus.json`;

        const { data, error } = await supabaseClient
            .storage
            .from("trofeus")
            .download(caminho);

        if (error) {
            if (error.statusCode === "404" ||
                error.status === 404 ||
                error.message?.toLowerCase().includes("not found")) {
                return;
            }
            throw error;
        }

        const trofeus = JSON.parse(await data.text());
        document.getElementById("trofeusTotaisConta").value =
    trofeus.totalConta ?? "";

        listaTrofeusBrawlers.querySelectorAll("[data-brawler]").forEach(input => {
            const nome = input.dataset.brawler;
            input.value = trofeus[nome] ?? "";
        });

    } catch (error) {
        console.error("Erro ao carregar troféus:", error);
        alert("Não foi possível carregar os troféus.");
    }
}
// SALVAR TROFÉUS NO SUPABASE
// ==========================================

const salvarTrofeusButton = document.getElementById("salvarTrofeus");

salvarTrofeusButton?.addEventListener("click", async () => {

    if (!jogadorSelecionadoTrofeus) {
        alert("Selecione um jogador primeiro.");
        return;
    }

    const trofeus = {};
    trofeus.totalConta =
    Number(document.getElementById("trofeusTotaisConta").value) || 0;

    listaTrofeusBrawlers.querySelectorAll("[data-brawler]").forEach(input => {
        trofeus[input.dataset.brawler] =
            input.value === "" ? 0 : Number(input.value);
    });

    salvarTrofeusButton.disabled = true;
    salvarTrofeusButton.textContent = "SALVANDO...";

    try {
        const arquivo = new Blob(
            [JSON.stringify(trofeus)],
            { type: "application/json" }
        );

        const caminho = `${jogadorSelecionadoTrofeus}/trofeus.json`;

        const { error } = await supabaseClient
            .storage
            .from("trofeus")
            .upload(caminho, arquivo, {
                upsert: true,
                contentType: "application/json",
                cacheControl: "0"
            });

        if (error) throw error;

        // REGISTRAR ATIVIDADE RECENTE
        try {
            const { error: erroAtividade } = await supabaseClient
                .from("atividades")
                .insert({
                   jogador_id: jogadorSelecionadoTrofeus,
jogador_nome:
    seletorJogadorTrofeus.selectedOptions[0].textContent,
                    tipo: "trofeus_atualizados",
                   descricao: "Teve seus troféus atualizados."
                });

            if (erroAtividade) throw erroAtividade;

        } catch (erro) {
            console.error("Erro ao registrar atividade:", erro);
        }


        alert("Troféus salvos com sucesso!");
        if (seletorRankingBrawler?.value) {
    await carregarRankingBrawler(seletorRankingBrawler.value);
}

    } catch (error) {
        console.error("Erro ao salvar troféus:", error);
        alert(error.message || "Não foi possível salvar os troféus.");

    } finally {
        salvarTrofeusButton.disabled = false;
        salvarTrofeusButton.textContent = "SALVAR TROFÉUS";
    }

});

const pageTitle = document.getElementById("pageTitle");
const otherPageTitle = document.getElementById("otherPageTitle");

const logoutButton = document.getElementById("logoutButton");

const playersList = document.getElementById("playersList");
const playerSearch = document.getElementById("playerSearch");
const playerStatusFilter = document.getElementById("playerStatusFilter");

const totalPlayers = document.getElementById("totalPlayers");
const approvedPlayers = document.getElementById("approvedPlayers");
const pendingPlayers = document.getElementById("pendingPlayers");

// INDICADORES DA VISÃO GERAL
const overviewTotalPlayers = document.getElementById("overviewTotalPlayers");
const overviewApprovedPlayers = document.getElementById("overviewApprovedPlayers");
const overviewPendingPlayers = document.getElementById("overviewPendingPlayers");
const overviewAdmins = document.getElementById("overviewAdmins");

let perfilAtual = null;
let jogadoresCache = [];


// 3. ANIMAÇÃO DE ABERTURA

// TRANSIÇÃO DA TELA DE CARREGAMENTO
// 3. ANIMAÇÃO DE ABERTURA BRAWLCAJU

const loadingProgress = document.getElementById("loadingProgress");
const loadingPercentage = document.getElementById("loadingPercentage");

const mascotStage = document.querySelector(".mascot-stage");

const loadingDuration = 4500;
var loadingStart = null;

function atualizarCarregamento(timestamp) {

    if (!loadingStart) {
        loadingStart = timestamp;
    }

    const elapsed = timestamp - loadingStart;

    const progress = Math.min(
        Math.floor((elapsed / loadingDuration) * 100),
        100
    );

    if (loadingProgress) {
        loadingProgress.style.width = progress + "%";
    }

    if (loadingPercentage) {
        loadingPercentage.textContent = progress + "%";
    }

    if (elapsed < loadingDuration) {

        requestAnimationFrame(atualizarCarregamento);

    } else {

        if (loadingPercentage) {
            loadingPercentage.textContent = "100%";
        }

        if (loadingProgress) {
            loadingProgress.style.width = "100%";
        }

        setTimeout(() => {
            intro?.classList.add("hidden");
            login?.classList.remove("hidden");
        }, 300);
    }
}

// INICIAR ENTRADA EXPLOSIVA

mascotStage?.classList.add("mascot-enter");

intro?.classList.add("intro-start");

requestAnimationFrame(atualizarCarregamento);

// 4. MOSTRAR OU OCULTAR SENHA

if (togglePassword && passwordInput) {
    togglePassword.addEventListener("click", () => {
        passwordInput.type =
            passwordInput.type === "password" ? "text" : "password";

        togglePassword.textContent =
            passwordInput.type === "password" ? "Mostrar" : "Ocultar";
    });
}


// 5. PERMISSÕES DOS USUÁRIOS


function aplicarPermissoes(cargo) {

    const permissoes = {
        dono: [
            "overview",
            "players",
            "invites",
            "admins",
            "rankings",
            "competitions",
            "avaliarMissoes",
            "rewards",
            "news",
            "trofeus",
            "profile",
            "settings"
        ],

        adm: [
            "overview",
            "players",
            "invites",
            "rankings",
            "competitions",
            "avaliarMissoes",
            "rewards",
            "news",
            "profile"
        ],

        jogador: [
            "overview",
            "rankings",
            "competitions",
            "rewards",
            "news",
            "profile"
        ]
    };

    document.querySelectorAll("[data-page]").forEach(botao => {

        const pagina = botao.dataset.page;

        botao.style.display =
            permissoes[cargo]?.includes(pagina) ? "" : "none";

    });
        const areaEncerrarTemporada =
        document.getElementById("encerrarTemporadaArea");

    if (areaEncerrarTemporada) {
        areaEncerrarTemporada.style.display =
            cargo === "dono" ? "" : "none";
    }
}


// 6. ABRIR O PAINEL

function abrirPainel(perfil) {

    perfilAtual = perfil;
    carregarAtividadesRecentes();
   
    // PAINEL DE GERENCIAMENTO DO JORNAL
const painelNoticias = document.getElementById(
    "painelGerenciarNoticias"
);

if (painelNoticias) {
    painelNoticias.hidden = !(
        perfil.cargo === "dono" &&
        perfil.status === "aprovado"
    );
}
    carregarAvisos();
configurarCentralAvisos();

    carregarFotoPerfil();
    
    atualizarSequenciaDiaria();

    intro?.classList.add("hidden");
    login?.classList.add("hidden");
    dashboard?.classList.remove("hidden");

    if (dashboardName) {
        dashboardName.textContent =
            perfil.nome_usuario || perfil.nome;
    }

    const cargos = {
        dono: "DONO",
        adm: "ADMINISTRADOR",
        jogador: "JOGADOR"
    };

    if (dashboardRole) {
        dashboardRole.textContent =
            cargos[perfil.cargo] || "USUÁRIO";
    }


// PREENCHER DADOS DA PÁGINA DE PERFIL

const settingsName = document.getElementById("settingsName");
const settingsUsername = document.getElementById("settingsUsername");
const settingsRole = document.getElementById("settingsRole");
const settingsEmail = document.getElementById("settingsEmail");
const settingsStatus = document.getElementById("settingsStatus");

const settingsProfileName = document.getElementById("settingsProfileName");
const settingsProfileRole = document.getElementById("settingsProfileRole");

if (settingsName) {
    settingsName.value = perfil.nome || "";
}

if (settingsUsername) {
    settingsUsername.value = perfil.nome_usuario || "";
}

if (settingsRole) {
    settingsRole.value = cargos[perfil.cargo] || "USUÁRIO";
}
if (settingsEmail) {
    settingsEmail.value = perfil.email || "";
}

if (settingsStatus) {
    settingsStatus.value = perfil.status || "";
}

if (settingsProfileName) {
    settingsProfileName.textContent =
        perfil.nome_usuario || perfil.nome || "Jogador";
}

if (settingsProfileRole) {
    settingsProfileRole.textContent =
        cargos[perfil.cargo] || "USUÁRIO";
}

    aplicarPermissoes(perfil.cargo);

    abrirPagina("overview");
}
// ==========================================
// ALTERAR SENHA DO JOGADOR
// ==========================================

const alterarSenhaButton = document.getElementById("alterarSenhaButton");

if (alterarSenhaButton) {

    alterarSenhaButton.addEventListener("click", async () => {

        const novaSenha = document.getElementById("novaSenha").value;
        const confirmarSenha = document.getElementById("confirmarNovaSenha").value;
        const feedback = document.getElementById("senhaFeedback");

        feedback.textContent = "";

        if (!novaSenha || !confirmarSenha) {
            feedback.textContent = "Preencha os dois campos.";
            return;
        }

        if (novaSenha.length < 6) {
            feedback.textContent = "A senha precisa ter pelo menos 6 caracteres.";
            return;
        }

        if (novaSenha !== confirmarSenha) {
            feedback.textContent = "As senhas não são iguais.";
            return;
        }

        alterarSenhaButton.disabled = true;
        alterarSenhaButton.textContent = "ALTERANDO...";

        const { error } = await supabaseClient.auth.updateUser({
            password: novaSenha
        });

        if (error) {
            feedback.textContent = "Erro ao alterar senha: " + error.message;
        } else {
            feedback.textContent = "Senha alterada com sucesso!";

            document.getElementById("novaSenha").value = "";
            document.getElementById("confirmarNovaSenha").value = "";
        }

        alterarSenhaButton.disabled = false;
        alterarSenhaButton.textContent = "ALTERAR SENHA";

    });

}
// ==========================================
// MOSTRAR / OCULTAR SENHAS
// ==========================================

document.querySelectorAll(".toggle-password").forEach(botao => {

    botao.addEventListener("click", () => {

        const idCampo = botao.dataset.target;
        const campo = document.getElementById(idCampo);

        if (campo.type === "password") {
            campo.type = "text";
            botao.textContent = "Ocultar";
        } else {
            campo.type = "password";
            botao.textContent = "Mostrar";
        }

    });

});

// ==========================================
// FOTO DE PERFIL - BRAWLCAJU
// ==========================================


async function carregarFotoPerfil() {

    if (!perfilAtual?.id) return;

    const { data } = supabaseClient
        .storage
        .from("fotos-perfil")
        .getPublicUrl(`${perfilAtual.id}/avatar`);

    const imagens = [
        {
            imagem: document.getElementById("profileAvatarImage"),
            letra: document.getElementById("profileAvatarLetter")
        },
        {
            imagem: document.getElementById("settingsAvatarImage"),
            letra: document.getElementById("settingsAvatarLetter")
        }
    ];

    imagens.forEach(({ imagem, letra }) => {

        if (!imagem || !letra) return;

        imagem.onerror = () => {
            imagem.classList.add("hidden");
            letra.classList.remove("hidden");
        };

        imagem.onload = () => {
            imagem.classList.remove("hidden");
            letra.classList.add("hidden");
        };

        imagem.src = data.publicUrl + "?v=" + Date.now();

    });
}


// ==========================================
// SEQUÊNCIA DIÁRIA - BRAWLCAJU
// ==========================================

async function atualizarSequenciaDiaria() {

    console.log("SEQUÊNCIA: função iniciada!");

    if (!perfilAtual?.id) return;

    const pasta = `${perfilAtual.id}/sequencia.json`;

    // Data local do jogador
    function formatarData(data) {
        const ano = data.getFullYear();
        const mes = String(data.getMonth() + 1).padStart(2, "0");
        const dia = String(data.getDate()).padStart(2, "0");

        return `${ano}-${mes}-${dia}`;
    }

    const hoje = formatarData(new Date());

    const ontemData = new Date();
    ontemData.setDate(ontemData.getDate() - 1);

    const ontem = formatarData(ontemData);

    try {

        const { data: arquivo, error } = await supabaseClient
            .storage
            .from("sequencias")
            .download(pasta);

        let sequencia = {
            dias: 0,
            ultimoLogin: null,
            diasAtivos: []
        };

        if (error) {

            const mensagem = (error.message || "").toLowerCase();

            const arquivoNaoExiste =
                error.statusCode === "404" ||
                error.status === 404 ||
                mensagem.includes("not found");

            if (!arquivoNaoExiste) {
                throw error;
            }

        } else {

            sequencia = JSON.parse(await arquivo.text());

        }

        // Atualizar somente se for um novo dia

        if (sequencia.ultimoLogin !== hoje) {

            if (sequencia.ultimoLogin === ontem) {
                sequencia.dias++;
            } else {
                sequencia.dias = 1;
            }

            sequencia.ultimoLogin = hoje;

            sequencia.diasAtivos = [
                ...(sequencia.diasAtivos || []),
                hoje
            ];

        }

        // Guardar somente os últimos 7 dias ativos

        const limite = new Date();
        limite.setDate(limite.getDate() - 6);

        sequencia.diasAtivos = [
            ...new Set(sequencia.diasAtivos || [])
        ].filter(data => data >= formatarData(limite));

        // Salvar no Supabase

        const arquivoJson = new Blob(
            [JSON.stringify(sequencia)],
            { type: "application/json" }
        );

        const { error: erroUpload } = await supabaseClient
            .storage
            .from("sequencias")
            .upload(pasta, arquivoJson, {
                upsert: true,
                contentType: "application/json",
                cacheControl: "0"
            });

        if (erroUpload) throw erroUpload;

        // Atualizar contador

        const contador = document.getElementById("streakCount");

        if (contador) {
            contador.textContent = sequencia.dias;
        }

        // Atualizar os foguinhos da semana

        const semana = document.getElementById("streakWeek");

        if (semana) {

            const dias = semana.querySelectorAll("span");

            const inicioSemana = new Date();
            inicioSemana.setDate(
                inicioSemana.getDate() -
                ((inicioSemana.getDay() + 6) % 7)
            );

            dias.forEach((elemento, indice) => {

                const data = new Date(inicioSemana);
                data.setDate(data.getDate() + indice);

                const dataFormatada = formatarData(data);
                const ativo = sequencia.diasAtivos.includes(dataFormatada);

                elemento.classList.toggle("active", ativo);
                elemento.title = ativo ? "Dia ativo" : "Dia sem acesso";

            });

        }

    } catch (error) {

        console.error("Erro ao atualizar sequência:", error);

    }
}

// ENVIAR FOTO ESCOLHIDA

profilePhotoInput?.addEventListener("change", async () => {

    const arquivo = profilePhotoInput.files[0];

    if (!arquivo || !perfilAtual?.id) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(arquivo.type)) {
        alert("Escolha uma imagem JPG, PNG ou WEBP.");
        profilePhotoInput.value = "";
        return;
    }

    if (arquivo.size > 5 * 1024 * 1024) {
        alert("A imagem deve ter no máximo 5 MB.");
        profilePhotoInput.value = "";
        return;
    }

    try {

        const { error } = await supabaseClient
            .storage
            .from("fotos-perfil")
            .upload(`${perfilAtual.id}/avatar`, arquivo, {
                upsert: true,
                contentType: arquivo.type,
                cacheControl: "0"
            });

        if (error) throw error;

        await carregarFotoPerfil();

        alert("Foto de perfil atualizada com sucesso!");

    } catch (error) {

        console.error("Erro ao enviar foto:", error);
        alert(error.message || "Não foi possível atualizar sua foto.");

    }

    profilePhotoInput.value = "";

});

// 7. NAVEGAÇÃO ENTRE AS PÁGINAS


// 7. NAVEGAÇÃO ENTRE AS PÁGINAS

async function abrirPagina(pagina) {

    const titulos = {
        overview: "Visão geral",
        players: "Jogadores",
        invites: "Convites",
        admins: "Administradores",
        rankings: "Rankings",
        competitions: "Competições",
        rewards: "Premiações",
        news: "Notícias",
        trofeus: "Troféus",
        profile: "Perfil",
        settings: "Configurações",
        avaliarMissoes: "Histórico de Avaliações",
    };

    const botao = document.querySelector(
        `[data-page="${pagina}"]`
    );

    if (!botao || botao.style.display === "none") {
        return;
    }

    const profilePage = document.getElementById("profilePage");
    const newsPage = document.getElementById("newsPage");
    const settingsPage = document.getElementById("settingsPage");
    const avaliarMissoesPage = document.getElementById("avaliarMissoesPage");
    const adminsPage = document.getElementById("adminsPage");
    adminsPage?.classList.toggle(
    "hidden",
    pagina !== "admins"
);

   const paginasPrincipais = [
    "overview",
    "players",
    "invites",
    "admins",
    "news",
    "profile",
    "settings",
    "rankings",
    "trofeus",
    "competitions",
    "avaliarMissoes",
];

    // Atualizar título
    if (pageTitle) {
        pageTitle.textContent = titulos[pagina] || "Brawlcaju";
    }

    // Mostrar a página selecionada
    overviewPage?.classList.toggle(
        "hidden",
        pagina !== "overview"
    );

    playersPage?.classList.toggle(
        "hidden",
        pagina !== "players"
    );

    invitesPage?.classList.toggle(
        "hidden",
        pagina !== "invites"
    );

    profilePage?.classList.toggle(
        "hidden",
        pagina !== "profile"
    );
    settingsPage?.classList.toggle(
    "hidden",
    pagina !== "settings"
);
    newsPage?.classList.toggle(
    "hidden",
    pagina !== "news"
);
   
    rankingsPage?.classList.toggle("hidden", pagina !== "rankings");
    trofeusPage?.classList.toggle("hidden", pagina !== "trofeus");
    competitionsPage?.classList.toggle(
    "hidden",
    pagina !== "competitions"
);
avaliarMissoesPage?.classList.toggle( "hidden", pagina !== "avaliarMissoes");

    otherPage?.classList.toggle(
        "hidden",
        paginasPrincipais.includes(pagina)
    );

    // Atualizar título das outras páginas
    if (
        otherPageTitle &&
        !paginasPrincipais.includes(pagina)
    ) {
        otherPageTitle.textContent = titulos[pagina] || "Página";
    }

    // Atualizar botão ativo
    document.querySelectorAll("[data-page]").forEach(item => {
        item.classList.remove("active");
    });

    botao.classList.add("active");

    // Carregar dados necessários
    if (pagina === "players") {
        await carregarJogadores();
    }

    if (pagina === "overview") {
    await carregarResumo();
    await carregarTop3Jogadores();
}

    if (pagina === "invites") {
        await carregarConvites();
    }
    if (pagina === "admins") {
    await carregarAdministradores();
}
    if (pagina === "trofeus") {
    await carregarJogadoresTrofeus();
    console.log("Página de troféus aberta");
    console.log(
        "Jogadores no seletor:",
        seletorJogadorTrofeus?.options.length
    );
}
if (pagina === "rankings") {

    await carregarRankingGeral();

    if (seletorRankingBrawler?.value) {
        await carregarRankingBrawler(seletorRankingBrawler.value);
    }
}
if (pagina === "avaliarMissoes") {
    await carregarEnviosPendentes();
    await carregarHistoricoAvaliacoes();
}
if (pagina === "news") {

    await carregarNoticiasPublicadas();

    if (
        perfilAtual?.cargo === "dono" &&
        perfilAtual?.status === "aprovado"
    ) {
        await carregarNoticiasPendentes();
    }

}
}



// 8. CLIQUES NO MENU

document.querySelectorAll("[data-page]").forEach(botao => {

    botao.addEventListener("click", () => {
        abrirPagina(botao.dataset.page);
    });

});


// CLIQUES NAS TEMPORADAS DO RANKING

document.querySelectorAll(".ranking-tab").forEach(botao => {

    botao.addEventListener("click", () => {

        const temporada = botao.dataset.season;

        document.querySelectorAll(".ranking-tab").forEach(item => {
            item.classList.remove("active");
        });

        botao.classList.add("active");

        document.getElementById("rankingAtual")
            ?.classList.toggle("hidden", temporada !== "atual");

        document.getElementById("rankingAnterior")
            ?.classList.toggle("hidden", temporada !== "anterior");
            if (temporada === "anterior") {
    carregarRankingAnterior();
}

    });

});

// 9. LOGIN

if (loginForm) {

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        if (!email || !password) {
            alert("Preencha o e-mail e a senha.");
            return;
        }

        loginButton.disabled = true;
        loginButton.textContent = "ENTRANDO...";

        try {

            const { data, error } =
                await supabaseClient.auth.signInWithPassword({
                    email,
                    password
                });

            if (error) {
                throw error;
            }

            const { data: perfil, error: perfilError } =
                await supabaseClient
                    .from("perfis")
                    .select("nome, nome_usuario, cargo, status")
                    .eq("id", data.user.id)
                    .single();

            if (perfilError || !perfil) {
    console.error("Erro ao buscar perfil:", perfilError);
    console.error("Usuário autenticado:", data.user.id);
    throw new Error("Não foi possível localizar seu perfil.");
}

            if (perfil.status !== "aprovado") {

                await supabaseClient.auth.signOut();

                throw new Error("Sua conta ainda não foi aprovada.");
            }

            const cargosValidos = ["dono", "adm", "jogador"];

            if (!cargosValidos.includes(perfil.cargo)) {

                await supabaseClient.auth.signOut();

                throw new Error("Seu cargo não está autorizado.");
            }
perfil.id = data.user.id;
perfil.email = data.user.email || "";

abrirPainel(perfil);
        } catch (error) {

            alert(error.message || "Erro ao realizar login.");

        } finally {

            loginButton.disabled = false;
            loginButton.textContent = "ENTRAR";

        }

    });

}


// 10. CARREGAR JOGADORES DO SUPABASE

async function carregarJogadores() {

    if (!perfilAtual ||
        !["dono", "adm"].includes(perfilAtual.cargo)) {
        return;
    }

    if (playersList) {
        playersList.textContent = "Carregando jogadores...";
    }

    try {

        const { data, error } = await supabaseClient
            .from("perfis")
            .select("id, nome, nome_usuario, cargo, status, criado_em")
            .eq("cargo", "jogador")
            .order("criado_em", { ascending: false });

        if (error) {
            throw error;
        }

        jogadoresCache = data || [];

atualizarIndicadores();
aplicarFiltrosJogadores();

} catch (error) {

    console.error("Erro ao carregar jogadores:", error);

    if (playersList) {
        playersList.textContent =
            "Não foi possível carregar os jogadores. Verifique as permissões do Supabase.";
    }

}
}
// ==========================================
// CARREGAR ADMINISTRADORES
// ==========================================

async function carregarAdministradores() {

    const adminsList = document.getElementById("adminsList");

    if (!adminsList) return;

    adminsList.textContent = "Carregando administradores...";

    try {

        const { data, error } = await supabaseClient
            .from("perfis")
            .select("id, nome, nome_usuario, cargo, status")
            .in("cargo", ["dono", "adm"])
            .eq("status", "aprovado");

        if (error) throw error;

        adminsList.replaceChildren();

        if (!data || data.length === 0) {
            adminsList.textContent = "Nenhum administrador encontrado.";
            return;
        }

        data.forEach(admin => {

            const card = document.createElement("div");

            card.style.padding = "15px";
            card.style.marginBottom = "12px";
            card.style.borderRadius = "12px";
            card.style.background = "#151b2b";
            card.style.border = "1px solid #293653";

            const nome = document.createElement("h3");
            nome.textContent = admin.nome || "Sem nome";

            const usuario = document.createElement("p");
            usuario.textContent = "@" + (admin.nome_usuario || "sem_usuario");

            const cargo = document.createElement("span");
            cargo.textContent = admin.cargo === "dono"
                ? "👑 DONO"
                : "♛ ADMINISTRADOR";

            card.append(nome, usuario, cargo);

// BOTÃO PARA REMOVER ADMINISTRADOR
if (perfilAtual?.cargo === "dono" && admin.cargo === "adm") {

    const remover = document.createElement("button");

    remover.type = "button";
    remover.textContent = "Remover ADM";

    remover.style.marginTop = "12px";

    estilizarBotao(remover, "#dc2626");

    remover.addEventListener("click", async () => {

        const confirmar = confirm(
            `Deseja remover ${admin.nome} do cargo de administrador?`
        );

        if (!confirmar) return;

        remover.disabled = true;
        remover.textContent = "Removendo...";

        try {

            const { error } = await supabaseClient.rpc(
                "rebaixar_adm_jogador",
                {
                    p_admin_id: admin.id
                }
            );

            if (error) throw error;

            alert("Administrador removido com sucesso!");

            await carregarAdministradores();

        } catch (error) {

            console.error("Erro ao remover administrador:", error);

            alert(error.message || "Não foi possível remover o administrador.");

            remover.disabled = false;
            remover.textContent = "Remover ADM";

        }

    });

    card.appendChild(remover);
}

adminsList.appendChild(card);

        });

    } catch (error) {

        console.error("Erro ao carregar administradores:", error);

        adminsList.textContent =
            "Não foi possível carregar os administradores.";

    }
}

// 11. ATUALIZAR CONTADORES

function atualizarIndicadores() {

    const total = jogadoresCache.length;

    const aprovados = jogadoresCache.filter(
        jogador => jogador.status === "aprovado"
    ).length;

    const pendentes = jogadoresCache.filter(
        jogador => jogador.status === "pendente"
    ).length;

    if (totalPlayers) {
        totalPlayers.textContent = total;
    }

    if (approvedPlayers) {
        approvedPlayers.textContent = aprovados;
    }

    if (pendingPlayers) {
        pendingPlayers.textContent = pendentes;
    }

}

// CARREGAR JOGADORES NO SELETOR DE TROFÉUS

async function carregarJogadoresTrofeus() {

    if (!perfilAtual ||
        !["dono", "adm"].includes(perfilAtual.cargo) ||
        !seletorJogadorTrofeus) {
        return;
    }

    seletorJogadorTrofeus.innerHTML =
        '<option value="">Carregando jogadores...</option>';

    try {

        const { data, error } = await supabaseClient
            .from("perfis")
            .select("id, nome, nome_usuario")
            .eq("cargo", "jogador")
            .eq("status", "aprovado")
            .order("nome", { ascending: true });

        if (error) throw error;

        seletorJogadorTrofeus.innerHTML =
            '<option value="">Selecione um jogador</option>';

        (data || []).forEach(jogador => {

            const opcao = document.createElement("option");

            opcao.value = jogador.id;
            opcao.textContent =
                jogador.nome_usuario || jogador.nome;

            seletorJogadorTrofeus.appendChild(opcao);

        });

    } catch (error) {

        console.error("Erro ao carregar jogadores para troféus:", error);

        seletorJogadorTrofeus.innerHTML =
            '<option value="">Erro ao carregar jogadores</option>';

    }
}
async function carregarRankingBrawler(brawler) {

    rankingBrawlerResultado.innerHTML = "<p>Carregando ranking...</p>";

    try {

        const { data: jogadores, error } = await supabaseClient
            .from("perfis")
            .select("id, nome, nome_usuario")
            .eq("cargo", "jogador")
            .eq("status", "aprovado");

        if (error) throw error;

        const ranking = [];

        for (const jogador of jogadores || []) {

            const caminho = `${jogador.id}/trofeus.json`;

            const { data: arquivo, error: erroArquivo } =
                await supabaseClient.storage
                    .from("trofeus")
                    .download(caminho);

            if (erroArquivo || !arquivo) continue;

            const texto = await arquivo.text();
            const trofeus = JSON.parse(texto);

            const quantidade = Number(trofeus[brawler]) || 0;

            if (quantidade > 0) {
                ranking.push({
                    nome: jogador.nome_usuario || jogador.nome,
                    trofeus: quantidade
                });
            }
        }

        ranking.sort((a, b) => b.trofeus - a.trofeus);

        if (ranking.length === 0) {
            rankingBrawlerResultado.innerHTML =
                "<p>Nenhum jogador possui troféus cadastrados neste Brawler.</p>";
            return;
        }

        rankingBrawlerResultado.innerHTML = `
            <div class="ranking-lista">
                ${ranking.map((jogador, index) => `
                    <div class="ranking-item">
                        <strong>
    ${index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : (index + 1) + "º"}
</strong>
                        <span>${jogador.nome}</span>
                        <strong>${jogador.trofeus} 🏆</strong>
                    </div>
                `).join("")}
            </div>
        `;

    } catch (error) {

        console.error("Erro ao carregar ranking:", error);

        rankingBrawlerResultado.innerHTML =
            "<p>Não foi possível carregar o ranking.</p>";
    }
}
if (seletorRankingBrawler) {
    seletorRankingBrawler.addEventListener("change", async () => {
        const brawler = seletorRankingBrawler.value;

        if (!brawler) {
            rankingBrawlerResultado.innerHTML =
                "<p>Selecione um Brawler para visualizar o ranking.</p>";
            return;
        }

        await carregarRankingBrawler(brawler);
    });
}
async function carregarRankingGeral() {

    rankingGeralResultado.innerHTML =
        "<p>Carregando ranking geral...</p>";

    try {

        const { data: jogadores, error } = await supabaseClient
            .from("perfis")
            .select("id, nome, nome_usuario")
            .eq("cargo", "jogador")
            .eq("status", "aprovado");

        if (error) throw error;

        const ranking = [];

        for (const jogador of jogadores || []) {

            const caminho = `${jogador.id}/trofeus.json`;

            const { data: arquivo, error: erroArquivo } =
                await supabaseClient.storage
                    .from("trofeus")
                    .download(caminho);

            if (erroArquivo || !arquivo) continue;

            try {

                const texto = await arquivo.text();
                const trofeus = JSON.parse(texto);

                const total = Number(trofeus.totalConta) || 0;
                if (total > 0) {
                    ranking.push({
                        nome: jogador.nome_usuario || jogador.nome,
                        trofeus: total
                    });
                }

            } catch (erro) {
                console.error("Erro nos troféus de:", jogador.nome, erro);
            }
        }

        ranking.sort((a, b) => b.trofeus - a.trofeus);

        if (ranking.length === 0) {
            rankingGeralResultado.innerHTML =
                "<p>Nenhum jogador possui troféus cadastrados.</p>";
            return;
        }

        rankingGeralResultado.innerHTML = `
            <div class="ranking-lista">
                ${ranking.map((jogador, index) => `
                    <div class="ranking-item">
                        <strong>
                            ${index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : (index + 1) + "º"}
                        </strong>
                        <span>${jogador.nome}</span>
                        <strong>${jogador.trofeus} 🏆</strong>
                    </div>
                `).join("")}
            </div>
        `;

    } catch (error) {

        console.error("Erro ao carregar ranking geral:", error);

        rankingGeralResultado.innerHTML =
            "<p>Não foi possível carregar o ranking geral.</p>";
    }
}


// ==========================================
// TOP 3 JOGADORES - VISÃO GERAL
// ==========================================

async function carregarTop3Jogadores() {

    const container = document.getElementById("top3Jogadores");

    if (!container) return;

    container.innerHTML = "<p>Carregando Top 3...</p>";

    try {

        const { data: jogadores, error } = await supabaseClient
            .from("perfis")
            .select("id, nome, nome_usuario")
            .eq("cargo", "jogador")
            .eq("status", "aprovado");

        if (error) throw error;

        const ranking = [];

        for (const jogador of jogadores || []) {

            const caminho = `${jogador.id}/trofeus.json`;

            const { data: arquivo, error: erroArquivo } =
                await supabaseClient.storage
                    .from("trofeus")
                    .download(caminho);

            if (erroArquivo || !arquivo) continue;

            try {

                const trofeus = JSON.parse(await arquivo.text());
                const total = Number(trofeus.totalConta) || 0;

                if (total > 0) {
                    ranking.push({
                        id: jogador.id,
                        nome: jogador.nome_usuario || jogador.nome,
                        trofeus: total
                    });
                }

            } catch (erro) {
                console.error("Erro ao ler troféus:", erro);
            }
        }

        ranking.sort((a, b) => b.trofeus - a.trofeus);

        const top3 = ranking.slice(0, 3);

        if (top3.length === 0) {
            container.innerHTML = "<p>Nenhum jogador possui troféus cadastrados.</p>";
            return;
        }

        container.innerHTML = "";

        top3.forEach((jogador, index) => {

            const card = document.createElement("article");
            card.className = `top3-card top3-posicao-${index + 1}`;

            const avatar = document.createElement("img");
            avatar.className = "top3-avatar";
            avatar.alt = `Foto de ${jogador.nome}`;

            const fallback = document.createElement("div");
            fallback.className = "top3-fallback";
            fallback.textContent = jogador.nome.charAt(0).toUpperCase();

            const { data: foto } = supabaseClient
                .storage
                .from("fotos-perfil")
                .getPublicUrl(`${jogador.id}/avatar`);

            avatar.src = foto.publicUrl;

            avatar.onload = () => fallback.classList.add("hidden");
            avatar.onerror = () => avatar.classList.add("hidden");

            const posicao = document.createElement("span");
            posicao.className = "top3-medalha";
           posicao.textContent = index + 1;

            const nome = document.createElement("h3");
            nome.textContent = jogador.nome;

            const total = document.createElement("strong");
            total.textContent = `${jogador.trofeus.toLocaleString("pt-BR")} 🏆`;

            card.append(posicao, avatar, fallback, nome, total);
            container.appendChild(card);

        });

    } catch (error) {

        console.error("Erro ao carregar Top 3:", error);
        container.innerHTML = "<p>Não foi possível carregar o Top 3.</p>";

    }
}

// CARREGAR RANKING DA TEMPORADA ANTERIOR



async function carregarRankingAnterior() {

   const resultado = document.getElementById("resultadoRankingAnterior");

    if (!resultado) return;

    resultado.innerHTML = "<p>Carregando histórico...</p>";

    try {

        const { data, error } = await supabaseClient
            .from("historico_trofeus")
            .select("jogador_id, jogador_nome, trofeus, tipo_registro, temporada")
            .eq("tipo_registro", "conta")
            .order("trofeus", { ascending: false });

        if (error) throw error;

        if (!data || data.length === 0) {
            resultado.innerHTML = "<p>Nenhuma temporada encerrada encontrada.</p>";
            return;
        }

        const temporadas = [...new Set(data.map(item => item.temporada))];

        const temporada = temporadas[0];

        const ranking = data.filter(item => item.temporada === temporada);

        resultado.innerHTML = `
            <h3>${temporada}</h3>
            <div class="ranking-lista">
                ${ranking.map((jogador, index) => `
                    <div class="ranking-item">
                        <strong>
                            ${index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : (index + 1) + "º"}
                        </strong>
                        <span>${jogador.jogador_nome}</span>
                        <strong>${jogador.trofeus} 🏆</strong>
                    </div>
                `).join("")}
            </div>
        `;

    } catch (error) {

        console.error("Erro ao carregar temporada anterior:", error);
        resultado.innerHTML = "<p>Não foi possível carregar o histórico.</p>";
    }
}

// CARREGAR RESUMO DA VISÃO GERAL

// CARREGAR RESUMO DA VISÃO GERAL

async function carregarResumo() {

    if (!perfilAtual || perfilAtual.cargo !== "dono") {
        return;
    }

    try {

        const { data, error } = await supabaseClient
            .from("perfis")
            .select("cargo, status");

        if (error) throw error;

        const perfis = data || [];

        const jogadores = perfis.filter(
            perfil => perfil.cargo === "jogador"
        );

        if (overviewTotalPlayers) {
            overviewTotalPlayers.textContent = jogadores.length;
        }

        if (overviewApprovedPlayers) {
            overviewApprovedPlayers.textContent =
                jogadores.filter(p => p.status === "aprovado").length;
        }

        if (overviewPendingPlayers) {
            overviewPendingPlayers.textContent =
                jogadores.filter(p => p.status === "pendente").length;
        }

        if (overviewAdmins) {
            overviewAdmins.textContent =
                perfis.filter(p => p.cargo === "adm").length;
        }

    } catch (error) {

        console.error("Erro ao carregar resumo:", error);

    }
}
// 12. PESQUISA E FILTROS

function aplicarFiltrosJogadores() {

    if (!playersList) return;

    const pesquisa = playerSearch?.value
        .trim()
        .toLowerCase() || "";

    const filtro = playerStatusFilter?.value || "todos";

    const jogadoresFiltrados = jogadoresCache.filter(jogador => {

        const nome = (jogador.nome || "").toLowerCase();
        const usuario = (jogador.nome_usuario || "").toLowerCase();

        const correspondePesquisa =
            nome.includes(pesquisa) ||
            usuario.includes(pesquisa);

        const correspondeStatus =
            filtro === "todos" || jogador.status === filtro;

        return correspondePesquisa && correspondeStatus;

    });

    renderizarJogadores(jogadoresFiltrados);

}


playerSearch?.addEventListener("input", aplicarFiltrosJogadores);

playerStatusFilter?.addEventListener(
    "change",
    aplicarFiltrosJogadores
);


// 13. MOSTRAR JOGADORES NA TELA

function renderizarJogadores(jogadores) {

    if (!playersList) return;

    playersList.replaceChildren();

    if (jogadores.length === 0) {

        const vazio = document.createElement("div");
        vazio.className = "players-empty";

        const titulo = document.createElement("h3");
        titulo.textContent = "Nenhum jogador encontrado";

        const mensagem = document.createElement("p");
        mensagem.textContent =
            "Não encontramos jogadores com esses filtros.";

        vazio.append(titulo, mensagem);
        playersList.appendChild(vazio);

        return;
    }

    jogadores.forEach(jogador => {

        const card = document.createElement("article");

        card.style.cssText = `
            background: rgba(255,255,255,0.035);
            border: 1px solid rgba(255,255,255,0.09);
            border-radius: 12px;
            padding: 16px;
            margin-bottom: 12px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 14px;
        `;

        const informacoes = document.createElement("div");

        const nome = document.createElement("strong");
        nome.textContent = jogador.nome || "Sem nome";

        nome.style.cssText = `
            display: block;
            font-size: 16px;
            margin-bottom: 5px;
        `;

        const usuario = document.createElement("small");
        usuario.textContent =
            "@" + (jogador.nome_usuario || "sem_usuario");

        usuario.style.display = "block";

        const status = document.createElement("small");

        const statusNomes = {
            aprovado: "APROVADO",
            pendente: "PENDENTE",
            rejeitado: "REJEITADO"
        };

        status.textContent =
            statusNomes[jogador.status] || jogador.status;

        status.style.cssText = `
            display: inline-block;
            margin-top: 9px;
            padding: 5px 9px;
            border-radius: 20px;
            font-size: 11px;
            font-weight: bold;
            background: ${
                jogador.status === "aprovado"
                    ? "rgba(34,197,94,0.15)"
                    : jogador.status === "pendente"
                    ? "rgba(234,179,8,0.15)"
                    : "rgba(239,68,68,0.15)"
            };
        `;

        informacoes.append(nome, usuario, status);

        const acoes = document.createElement("div");

        acoes.style.cssText = `
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        `;

        const detalhes = document.createElement("button");
        detalhes.type = "button";
        detalhes.textContent = "Ver perfil";
        detalhes.dataset.action = "detalhes";
        detalhes.dataset.id = jogador.id;

        estilizarBotao(detalhes, "#2563eb");

        acoes.appendChild(detalhes);

        // BOTÃO PARA PROMOVER JOGADOR A ADM
if (
    perfilAtual?.cargo === "dono" &&
    jogador.status === "aprovado"
) {
    const promover = document.createElement("button");

    promover.type = "button";
    promover.textContent = "Promover para ADM";
    promover.dataset.action = "promover";
    promover.dataset.id = jogador.id;

    estilizarBotao(promover, "#7c3aed");

    acoes.appendChild(promover);
}

        if (jogador.status === "pendente" ||
            jogador.status === "rejeitado") {

            const aprovar = document.createElement("button");
            aprovar.type = "button";
            aprovar.textContent = "Aprovar";
            aprovar.dataset.action = "aprovar";
            aprovar.dataset.id = jogador.id;

            estilizarBotao(aprovar, "#15803d");

            acoes.appendChild(aprovar);
        }

        if (jogador.status === "pendente" ||
            jogador.status === "aprovado") {

            const rejeitar = document.createElement("button");
            rejeitar.type = "button";
            rejeitar.textContent = "Rejeitar";
            rejeitar.dataset.action = "rejeitar";
            rejeitar.dataset.id = jogador.id;

            estilizarBotao(rejeitar, "#b91c1c");

            acoes.appendChild(rejeitar);
        }

        card.append(informacoes, acoes);
        playersList.appendChild(card);

    });

}


// 14. ESTILO DOS BOTÕES DE AÇÃO

function estilizarBotao(botao, cor) {

    botao.style.cssText = `
        background: ${cor};
        color: white;
        border: none;
        border-radius: 7px;
        padding: 9px 12px;
        cursor: pointer;
        font-weight: bold;
        font-size: 12px;
    `;

}


// 15. AÇÕES DE APROVAÇÃO E REJEIÇÃO

playersList?.addEventListener("click", async (event) => {

    const botao = event.target.closest("button[data-action]");

    if (!botao) return;

    const id = botao.dataset.id;
    const acao = botao.dataset.action;

    const jogador = jogadoresCache.find(item => item.id === id);

    if (!jogador) return;

    if (acao === "detalhes") {

        alert(
            "INFORMAÇÕES DO JOGADOR\n\n" +
            "Nome: " + (jogador.nome || "Não informado") + "\n" +
            "Usuário: @" + (jogador.nome_usuario || "Não informado") + "\n" +
            "Situação: " + jogador.status
        );

        return;
    }
    // PROMOVER JOGADOR PARA ADMINISTRADOR
if (acao === "promover") {

    if (perfilAtual?.cargo !== "dono") {
        alert("Somente o dono pode promover administradores.");
        return;
    }

    const confirmar = confirm(
        `Deseja promover ${jogador.nome} para administrador?`
    );

    if (!confirmar) return;

    botao.disabled = true;
    botao.textContent = "Promovendo...";

    try {

        const { error } = await supabaseClient.rpc(
            "promover_jogador_adm",
            {
                p_jogador_id: id
            }
        );

        if (error) throw error;

        alert("Jogador promovido para administrador com sucesso!");

        await carregarJogadores();

    } catch (error) {

        console.error("Erro ao promover jogador:", error);

        alert(error.message || "Não foi possível promover o jogador.");

        botao.disabled = false;
        botao.textContent = "Promover para ADM";

    }

    return;
}

    if (!["aprovar", "rejeitar"].includes(acao)) return;

    const novoStatus =
        acao === "aprovar" ? "aprovado" : "rejeitado";

    const confirmar = confirm(
        `Deseja realmente ${acao} o jogador ${jogador.nome}?`
    );

    if (!confirmar) return;

    botao.disabled = true;
    botao.textContent = "Aguarde...";

    try {

        const { error } = await supabaseClient.rpc(
            "atualizar_status_jogador",
            {
                p_jogador_id: id,
                p_novo_status: novoStatus
            }
        );

        if (error) {
            throw error;
        }

        alert(
            novoStatus === "aprovado"
                ? "Jogador aprovado com sucesso!"
                : "Jogador rejeitado."
        );

        await carregarJogadores();

    } catch (error) {

        console.error("Erro ao atualizar jogador:", error);

        alert(
            error.message || "Não foi possível atualizar o jogador."
        );

        botao.disabled = false;
        botao.textContent =
            acao === "aprovar" ? "Aprovar" : "Rejeitar";

    }

});


// 16. CADASTRO COM CONVITE

const registerForm = document.getElementById("registerForm");
const showRegisterButton = document.getElementById("showRegisterButton");
const backToLoginButton = document.getElementById("backToLoginButton");
const registerInviteCode = document.getElementById("registerInviteCode");
const registerButton = document.getElementById("registerButton");

function mostrarCadastro() {
    loginForm?.classList.add("hidden");
    registerForm?.classList.remove("hidden");
    if (showRegisterButton) showRegisterButton.classList.add("hidden");
}

function mostrarLogin() {
    registerForm?.classList.add("hidden");
    loginForm?.classList.remove("hidden");
    if (showRegisterButton) showRegisterButton.classList.remove("hidden");
}

showRegisterButton?.addEventListener("click", mostrarCadastro);
backToLoginButton?.addEventListener("click", mostrarLogin);

const conviteDaUrl = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("convite");

if (conviteDaUrl && registerInviteCode) {
    registerInviteCode.value = conviteDaUrl.toUpperCase();
    mostrarCadastro();
}

registerForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nome = document.getElementById("registerName")?.value.trim();
    const nome_usuario = document.getElementById("registerUsername")?.value.trim();
    const email = document.getElementById("registerEmail")?.value.trim();
    const password = document.getElementById("registerPassword")?.value;
    const invite_code = registerInviteCode?.value.trim().toUpperCase();

    if (!nome || !nome_usuario || !email || !password || !invite_code) {
        alert("Preencha todos os campos.");
        return;
    }

    if (password.length < 8) {
        alert("A senha precisa ter pelo menos 8 caracteres.");
        return;
    }

    registerButton.disabled = true;
    registerButton.textContent = "CRIANDO CONTA...";

    try {
        const { data, error } = await supabaseClient.auth.signUp({
            email,
            password,
            options: {
                data: { nome, nome_usuario, invite_code }
            }
        });

        if (error) throw error;

        if (data.user) {
            alert("Cadastro recebido! Confira seu e-mail e clique no link de confirmação. Depois, sua conta aguardará a aprovação do Dono ou de um ADM.");
            registerForm.reset();
            mostrarLogin();

            if (window.location.hash) {
                history.replaceState(null, "", window.location.pathname + window.location.search);
            }
        }
    } catch (error) {
        console.error("Erro no cadastro:", error);
        alert(error.message || "Não foi possível criar a conta. Confira o convite e tente novamente.");
    } finally {
        registerButton.disabled = false;
        registerButton.textContent = "CRIAR CONTA";
    }
});


// 17. GERENCIAMENTO DE CONVITES

const generateInviteButton = document.getElementById("generateInviteButton");
const newInviteResult = document.getElementById("newInviteResult");
const newInviteCode = document.getElementById("newInviteCode");
const invitesList = document.getElementById("invitesList");
const copyInviteCodeButton = document.getElementById("copyInviteCodeButton");
const copyInviteLinkButton = document.getElementById("copyInviteLinkButton");
const inviteCopyFeedback = document.getElementById("inviteCopyFeedback");

let conviteGeradoAtual = "";

function estilizarBotaoConvite(botao) {
    if (!botao) return;

    botao.style.cssText = "padding:9px 12px;border:1px solid rgba(255,255,255,.16);border-radius:7px;background:#172554;color:white;cursor:pointer;font-weight:700;";
}

estilizarBotaoConvite(copyInviteCodeButton);
estilizarBotaoConvite(copyInviteLinkButton);
estilizarBotaoConvite(document.getElementById("refreshInvitesButton"));

function linkDoConvite(codigo) {
    return window.location.origin + window.location.pathname + "#convite=" + encodeURIComponent(codigo);
}

async function copiarTexto(texto, mensagem) {
    try {
        await navigator.clipboard.writeText(texto);

        if (inviteCopyFeedback) {
            inviteCopyFeedback.textContent = mensagem;
        }

    } catch (error) {
        window.prompt("Copie o conteúdo abaixo:", texto);
    }
}

generateInviteButton?.addEventListener("click", async () => {

    if (!perfilAtual || !["dono", "adm"].includes(perfilAtual.cargo)) return;

    generateInviteButton.disabled = true;
    generateInviteButton.textContent = "GERANDO...";

    try {

        const { data, error } = await supabaseClient.rpc("gerar_convite");

        if (error) throw error;

        conviteGeradoAtual = data;

        if (newInviteCode) {
            newInviteCode.textContent = data;
        }

        newInviteResult?.classList.remove("hidden");

        if (inviteCopyFeedback) {
            inviteCopyFeedback.textContent = "Guarde este código: ele não poderá ser recuperado depois.";
        }

        await carregarConvites();

    } catch (error) {

        console.error("Erro ao gerar convite:", error);
        alert(error.message || "Não foi possível gerar o convite.");

    } finally {

        generateInviteButton.disabled = false;
        generateInviteButton.textContent = "＋ GERAR CONVITE";

    }

});

copyInviteCodeButton?.addEventListener("click", () => {
    if (conviteGeradoAtual) {
        copiarTexto(conviteGeradoAtual, "Código copiado!");
    }
});

copyInviteLinkButton?.addEventListener("click", () => {
    if (conviteGeradoAtual) {
        copiarTexto(linkDoConvite(conviteGeradoAtual), "Link de convite copiado!");
    }
});

document.getElementById("refreshInvitesButton")?.addEventListener("click", carregarConvites);

async function carregarConvites() {

    if (!perfilAtual ||
        !["dono", "adm"].includes(perfilAtual.cargo) ||
        !invitesList) return;

    invitesList.textContent = "Carregando convites...";

    try {

        const { data, error } = await supabaseClient.rpc("listar_convites");

        if (error) throw error;

        invitesList.replaceChildren();

        if (!data || data.length === 0) {
            invitesList.textContent = "Nenhum convite foi gerado ainda.";
            return;
        }

        data.forEach(convite => {

            const card = document.createElement("article");

            card.style.cssText = "padding:13px;margin-bottom:10px;border:1px solid rgba(255,255,255,.10);border-radius:9px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;";

            const info = document.createElement("div");

            const criado = new Date(convite.criado_em).toLocaleString("pt-BR");
            const expira = new Date(convite.expira_em).toLocaleString("pt-BR");

            const situacao = convite.revogado_em
                ? "Revogado"
                : convite.usado_em
                ? "Utilizado"
                : new Date(convite.expira_em) <= new Date()
                ? "Expirado"
                : "Disponível";

            const titulo = document.createElement("strong");
            titulo.textContent = "Convite — " + situacao;

            const detalhe = document.createElement("small");
            detalhe.style.display = "block";
            detalhe.style.marginTop = "5px";
            detalhe.textContent = "Criado: " + criado + " | Expira: " + expira;

            info.append(titulo, detalhe);
            card.appendChild(info);
            invitesList.appendChild(card);

        });

    } catch (error) {

        console.error("Erro ao listar convites:", error);

        invitesList.textContent =
            "Não foi possível carregar os convites. Verifique a função listar_convites no Supabase.";

    }

}


// 18. SAIR DA CONTA

if (logoutButton) {

    logoutButton.addEventListener("click", async () => {

        const confirmar = confirm(
            "Deseja realmente sair da sua conta?"
        );

        if (!confirmar) return;

        const { error } = await supabaseClient.auth.signOut();

        if (error) {
            alert("Não foi possível sair da conta.");
            return;
        }

        perfilAtual = null;
        jogadoresCache = [];

        loginForm?.reset();

        if (passwordInput) {
            passwordInput.type = "password";
        }

        dashboard?.classList.add("hidden");
        login?.classList.remove("hidden");

        document.querySelectorAll("[data-page]").forEach(botao => {
            botao.classList.remove("active");
        });

    });

}

// ENCERRAR TEMPORADA E SALVAR HISTÓRICO

const botaoEncerrarTemporada =
    document.getElementById("encerrarTemporada");

botaoEncerrarTemporada?.addEventListener("click", async () => {

    if (!perfilAtual || perfilAtual.cargo !== "dono") {
        alert("Somente o dono pode encerrar uma temporada.");
        return;
    }

    const campoTemporada =
        document.getElementById("nomeTemporadaEncerrar");

    const temporada = campoTemporada?.value.trim();

    if (!temporada) {
        alert("Informe o nome da temporada.");
        return;
    }

    if (!confirm(
        `Tem certeza que deseja encerrar ${temporada} e salvar o histórico de todos os jogadores?`
    )) {
        return;
    }

    botaoEncerrarTemporada.disabled = true;
    botaoEncerrarTemporada.textContent = "SALVANDO HISTÓRICO...";

    try {

        // Verificar se a temporada já foi registrada

        const { data: existente, error: erroConsulta } =
            await supabaseClient
                .from("historico_trofeus")
                .select("id")
                .eq("temporada", temporada)
                .limit(1);

        if (erroConsulta) throw erroConsulta;

        if (existente && existente.length > 0) {
            throw new Error("Essa temporada já possui histórico registrado.");
        }

        // Buscar jogadores aprovados

        const { data: jogadores, error: erroJogadores } =
            await supabaseClient
                .from("perfis")
                .select("id, nome, nome_usuario")
                .eq("cargo", "jogador")
                .eq("status", "aprovado");

        if (erroJogadores) throw erroJogadores;

        const registros = [];

        // Buscar os troféus de cada jogador

        for (const jogador of jogadores || []) {

            const caminho = `${jogador.id}/trofeus.json`;

            const { data: arquivo, error: erroArquivo } =
                await supabaseClient.storage
                    .from("trofeus")
                    .download(caminho);

            if (erroArquivo || !arquivo) {
                throw new Error(
                    "Não foi possível carregar os troféus de um jogador. Nenhum histórico foi salvo."
                );
            }

            const dados = JSON.parse(await arquivo.text());

            const totalConta =
                Math.max(0, Math.trunc(Number(dados.totalConta) || 0));

            // Registro do total da conta

            registros.push({
                temporada,
                jogador_id: jogador.id,
                jogador_nome: jogador.nome_usuario || jogador.nome,
                brawler_nome: null,
                trofeus: totalConta,
                total_conta: totalConta,
                tipo_registro: "conta"
            });

            // Registros individuais dos Brawlers

            for (const [nome, valor] of Object.entries(dados)) {

                if (nome === "totalConta") continue;

                const quantidade = Number(valor);

                if (!Number.isFinite(quantidade)) continue;

                registros.push({
                    temporada,
                    jogador_id: jogador.id,
                    jogador_nome: jogador.nome_usuario || jogador.nome,
                    brawler_nome: nome,
                    trofeus: Math.max(0, Math.trunc(quantidade)),
                    total_conta: totalConta,
                    tipo_registro: "brawler"
                });
            }
        }

        if (registros.length === 0) {
            throw new Error("Não existem dados para salvar.");
        }

        // Salvar todo o histórico

        const { error: erroSalvar } = await supabaseClient
            .from("historico_trofeus")
            .insert(registros);

        if (erroSalvar) throw erroSalvar;

        alert(
            `${temporada} encerrada! Histórico de troféus salvo com sucesso.`
        );

        campoTemporada.value = "";

    } catch (error) {

        console.error("Erro ao encerrar temporada:", error);
        alert(error.message || "Não foi possível encerrar a temporada.");

    } finally {

        botaoEncerrarTemporada.disabled = false;
        botaoEncerrarTemporada.textContent = "ENCERRAR TEMPORADA";

    }

});


// MOSTRAR FORMULÁRIO PARA DONO E ADMINISTRADOR

function configurarCentralAvisos() {

    const painel = document.getElementById("painelPublicarAviso");

    if (!painel || !perfilAtual) return;

    const podePublicar =
        perfilAtual.status === "aprovado" &&
        ["dono", "adm"].includes(perfilAtual.cargo);

    painel.hidden = !podePublicar;
}


// PUBLICAR AVISO

const botaoPublicarAviso =
    document.getElementById("publicarAviso");

botaoPublicarAviso?.addEventListener("click", async () => {

    if (
        !perfilAtual?.id ||
        perfilAtual.status !== "aprovado" ||
        !["dono", "adm"].includes(perfilAtual.cargo)
    ) {
        alert("Você não tem permissão para publicar avisos.");
        return;
    }

    const titulo = document
        .getElementById("tituloAviso")
        .value.trim();

    const descricao = document
        .getElementById("descricaoAviso")
        .value.trim();

    const categoria = document
        .getElementById("categoriaAviso")
        .value;

    const importante = document
        .getElementById("avisoImportante")
        .checked;

    if (!titulo || !descricao) {
        alert("Preencha o título e a descrição do aviso.");
        return;
    }

    botaoPublicarAviso.disabled = true;
    botaoPublicarAviso.textContent = "PUBLICANDO...";

    try {

        const { error } = await supabaseClient
            .from("avisos")
            .insert({
                titulo,
                descricao,
                categoria,
                importante,
                autor_id: perfilAtual.id
            });

                if (error) throw error;

        // ENVIAR NOTIFICAÇÃO PUSH
        const { data: resultadoPush, error: erroPush } =
            await supabaseClient.functions.invoke(
                "enviar-notificacao",
                {
                    body: {
                        titulo: titulo,
                        mensagem: descricao
                    }
                }
            );

        if (erroPush) {
            console.error("Erro ao enviar notificações:", erroPush);
        } else {
            console.log("Resultado das notificações:", resultadoPush);
        }

        document.getElementById("tituloAviso").value = "";
        document.getElementById("descricaoAviso").value = "";
        document.getElementById("categoriaAviso").value = "Geral";
        document.getElementById("avisoImportante").checked = false;

        await carregarAvisos();

        alert("Aviso publicado com sucesso!");

    } catch (error) {

        console.error("Erro ao publicar aviso:", error);
        alert(error.message || "Não foi possível publicar o aviso.");

    } finally {

        botaoPublicarAviso.disabled = false;
        botaoPublicarAviso.textContent = "📢 PUBLICAR AVISO";

    }

});

// ==========================================
// EDITAR AVISO
// ==========================================


async function editarAviso(aviso) {

    const novoTitulo = prompt(
        "Editar título do aviso:",
        aviso.titulo
    );

    if (novoTitulo === null) return;

    const novaDescricao = prompt(
        "Editar descrição do aviso:",
        aviso.descricao
    );

    if (novaDescricao === null) return;

    const categorias = [
        "Geral",
        "Importante",
        "Campeonato",
        "Atualização"
    ];

    const categoriaAtual = categorias.indexOf(aviso.categoria);

    const escolhaCategoria = prompt(
        "Escolha a categoria:\n1 - Geral\n2 - Importante\n3 - Campeonato\n4 - Atualização",
        String(categoriaAtual + 1)
    );

    if (escolhaCategoria === null) return;

    const categoria = categorias[Number(escolhaCategoria) - 1];

    if (!categoria) {
        alert("Categoria inválida.");
        return;
    }

    const importante = confirm(
        "Deseja destacar este aviso como IMPORTANTE?"
    );

    if (!novoTitulo.trim() || !novaDescricao.trim()) {
        alert("O título e a descrição não podem ficar vazios.");
        return;
    }

    try {

        const { error } = await supabaseClient
            .from("avisos")
            .update({
                titulo: novoTitulo.trim(),
                descricao: novaDescricao.trim(),
                categoria,
                importante,
                atualizado_em: new Date().toISOString()
            })
            .eq("id", aviso.id);

        if (error) throw error;

        await carregarAvisos();

        alert("Aviso atualizado com sucesso!");

    } catch (error) {

        console.error("Erro ao editar aviso:", error);
        alert(error.message || "Não foi possível editar o aviso.");

    }
}


// ==========================================
// EXCLUIR AVISO
// ==========================================

async function excluirAviso(id) {

    const confirmar = confirm(
        "Tem certeza que deseja excluir este aviso?"
    );

    if (!confirmar) return;

    try {

        const { error } = await supabaseClient
            .from("avisos")
            .delete()
            .eq("id", id);

        if (error) throw error;

        await carregarAvisos();

        alert("Aviso excluído com sucesso!");

    } catch (error) {

        console.error("Erro ao excluir aviso:", error);
        alert(error.message || "Não foi possível excluir o aviso.");

    }
}
// ==========================================
// REGISTRO DO SERVICE WORKER
// ==========================================

if ("serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
        try {
            const registro = await navigator.serviceWorker.register(
                "./service-worker.js"
            );

            console.log("Service Worker registrado!", registro);

        } catch (erro) {
            console.error("Erro ao registrar Service Worker:", erro);
        }
    });
}
// ==========================================
// ATIVAÇÃO DAS NOTIFICAÇÕES PUSH
// ==========================================

function converterChaveVapid(chave) {
    const padding = "=".repeat((4 - chave.length % 4) % 4);
    const base64 = (chave + padding)
        .replace(/-/g, "+")
        .replace(/_/g, "/");

    const raw = atob(base64);

    return Uint8Array.from(raw, letra => letra.charCodeAt(0));
}

async function ativarNotificacoesPush() {
    const botao = document.getElementById("ativarNotificacoes");
    const status = document.getElementById("statusNotificacoes");

    try {
        if (!perfilAtual || !perfilAtual.id) {
            throw new Error("Faça login para ativar as notificações.");
        }

        if (!("PushManager" in window) || !("serviceWorker" in navigator)) {
            throw new Error("Seu navegador não suporta notificações Push.");
        }

        const permissao = await Notification.requestPermission();

        if (permissao !== "granted") {
            throw new Error("Você não autorizou as notificações.");
        }

        const registro = await navigator.serviceWorker.ready;

        let inscricao = await registro.pushManager.getSubscription();

        if (!inscricao) {
            inscricao = await registro.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: converterChaveVapid(VAPID_PUBLIC_KEY)
            });
        }

        const dados = inscricao.toJSON();

        const { error } = await supabaseClient
            .from("inscricoes_push")
            .upsert({
                jogador_id: perfilAtual.id,
                endpoint: dados.endpoint,
                p256dh: dados.keys.p256dh,
                auth: dados.keys.auth
            }, {
                onConflict: "endpoint"
            });

        if (error) throw error;

        status.textContent = "✅ Notificações ativadas com sucesso!";
        botao.textContent = "🔔 NOTIFICAÇÕES ATIVADAS";

    } catch (erro) {
        console.error("Erro ao ativar notificações:", erro);
        status.textContent = erro.message || "Não foi possível ativar as notificações.";
    }
}

document.getElementById("ativarNotificacoes")
    ?.addEventListener("click", ativarNotificacoesPush);
       

// ==========================================
// ATIVIDADES RECENTES - BRAWLCAJU
// ==========================================


async function carregarAtividadesRecentes() {
    const lista = document.getElementById("listaAtividadesRecentes");

    if (!lista) return;

    lista.textContent = "Carregando atividades...";

    try {
        const { data, error } = await supabaseClient
            .from("atividades")
            .select("jogador_id, jogador_nome, tipo, descricao, created_at")
            .order("created_at", { ascending: false })
            .limit(8);

        if (error) throw error;

        lista.innerHTML = "";

        if (!data || data.length === 0) {
            lista.textContent = "Nenhuma atividade registrada ainda.";
            return;
        }

        data.forEach(atividade => {

            const item = document.createElement("div");
            item.className = "recent-activity-item";

            // FOTO DO JOGADOR
            const avatarContainer = document.createElement("div");
            avatarContainer.className = "recent-activity-avatar";

            const avatar = document.createElement("img");

            const letra = document.createElement("span");
            letra.className = "recent-activity-fallback";
            letra.textContent =
                (atividade.jogador_nome || "?").charAt(0).toUpperCase();

            if (atividade.jogador_id) {
                const { data: foto } = supabaseClient
                    .storage
                    .from("fotos-perfil")
                    .getPublicUrl(`${atividade.jogador_id}/avatar`);

                avatar.src = foto.publicUrl;

                avatar.onerror = () => {
                    avatar.classList.add("hidden");
                    letra.classList.remove("hidden");
                };

                avatar.onload = () => {
                    letra.classList.add("hidden");
                };
            }

            if (!atividade.jogador_id) {
                avatar.classList.add("hidden");
            }

            avatarContainer.append(avatar, letra);

            // ÍCONE DA ATIVIDADE
            const icone = document.createElement("span");
            icone.className = "recent-activity-icon";

            const icones = {
                trofeus_atualizados: "🏆"
            };

            icone.textContent = icones[atividade.tipo] || "⚡";

            // INFORMAÇÕES
            const conteudo = document.createElement("div");
            conteudo.className = "recent-activity-content";

            const nome = document.createElement("strong");
            nome.textContent = atividade.jogador_nome;

            const descricao = document.createElement("p");
            descricao.textContent = atividade.descricao;

            const horario = document.createElement("small");
            horario.className = "recent-activity-time";

            const diferenca = Math.max(
                0,
                Date.now() - new Date(atividade.created_at).getTime()
            );

            const minutos = Math.floor(diferenca / 60000);
            const horas = Math.floor(diferenca / 3600000);
            const dias = Math.floor(diferenca / 86400000);

            if (minutos < 1) {
                horario.textContent = "Agora mesmo";
            } else if (minutos < 60) {
                horario.textContent = `Há ${minutos} min`;
            } else if (horas < 24) {
                horario.textContent = `Há ${horas} h`;
            } else if (dias < 7) {
                horario.textContent = `Há ${dias} dias`;
            } else {
                horario.textContent = new Date(
                    atividade.created_at
                ).toLocaleDateString("pt-BR");
            }

            conteudo.append(nome, descricao, horario);

            item.append(avatarContainer, icone, conteudo);

            lista.appendChild(item);
        });

    } catch (error) {
        console.error("Erro ao carregar atividades:", error);
        lista.textContent = "Não foi possível carregar as atividades.";
    }
}


// ==========================================
// CENTRAL DE AVISOS - BRAWLCAJU
// ==========================================



async function carregarAvisos() {

    const lista = document.getElementById("listaAvisos");
    const contador = document.getElementById("totalAvisos");

    if (!lista) return;

    lista.textContent = "Carregando avisos...";

    try {

        const { data, error } = await supabaseClient
            .from("avisos")
            .select(`
                *,
                autor:perfis!avisos_autor_id_fkey(
                    nome,
                    nome_usuario
                )
            `)
            .order("created_at", { ascending: false });

        if (error) throw error;

        lista.innerHTML = "";

        const avisos = data || [];

        if (contador) {
            contador.textContent =
                `${avisos.length} ${avisos.length === 1 ? "aviso" : "avisos"}`;
        }

        if (avisos.length === 0) {
            lista.textContent = "Nenhum aviso publicado.";
            return;
        }

        const podeGerenciar =
            perfilAtual?.status === "aprovado" &&
            ["dono", "adm"].includes(perfilAtual?.cargo);

        avisos.forEach(aviso => {

            const card = document.createElement("div");
            card.className = "announcement-item";

            const titulo = document.createElement("h3");
            titulo.textContent =
                (aviso.importante ? "📌 " : "") + aviso.titulo;

            const categoria = document.createElement("small");
            categoria.textContent = "Categoria: " + aviso.categoria;

            const descricao = document.createElement("p");
            descricao.textContent = aviso.descricao;

            const autor = document.createElement("small");
            autor.textContent =
                "Publicado por: " +
                (aviso.autor?.nome || aviso.autor?.nome_usuario || "Administrador");

            card.append(titulo, categoria, descricao, autor);

            if (podeGerenciar) {

                const botoes = document.createElement("div");
                botoes.className = "announcement-actions";

                const botaoEditar = document.createElement("button");
                botaoEditar.textContent = "✏️ Editar";

                botaoEditar.addEventListener("click", () => {
                    editarAviso(aviso);
                });

                const botaoExcluir = document.createElement("button");
                botaoExcluir.textContent = "🗑️ Excluir";

                botaoExcluir.addEventListener("click", () => {
                    excluirAviso(aviso.id);
                });

                botoes.append(botaoEditar, botaoExcluir);
                card.appendChild(botoes);
            }

            lista.appendChild(card);
        });

    } catch (error) {

        console.error("Erro ao carregar avisos:", error);
        lista.textContent = "Não foi possível carregar os avisos.";

    }
}

// ==========================================
// ENVIAR COMPROVANTES - MISSÃO DE SEGUNDA
   
    // ==========================================
// ENVIAR COMPROVANTES - MISSÃO DE SEGUNDA
// ==========================================

const enviarMissao2k = document.getElementById("enviarMissao2k");

enviarMissao2k?.addEventListener("click", async () => {

    if (!perfilAtual?.id) {
        alert("Você precisa estar conectado para enviar a missão.");
        return;
    }

    if (new Date().getDay() !== 1) {
        alert("Essa missão só pode ser enviada na segunda-feira.");
        return;
    }

    if (new Date().getHours() >= 23) {
        alert("O prazo para enviar essa missão terminou às 23h.");
        return;
    }

    const brawler = document.getElementById("brawlerMissao2k").value;
    const printInicial = document.getElementById("printInicial2k").files[0];
    const printFinal = document.getElementById("printFinal2k").files[0];

    if (!brawler || !printInicial || !printFinal) {
        alert("Selecione um Brawler e envie os dois comprovantes.");
        return;
    }

    if (
        !printInicial.type.startsWith("image/") ||
        !printFinal.type.startsWith("image/")
    ) {
        alert("Os comprovantes precisam ser imagens.");
        return;
    }

    if (
        printInicial.size > 5 * 1024 * 1024 ||
        printFinal.size > 5 * 1024 * 1024
    ) {
        alert("Cada imagem deve ter no máximo 5 MB.");
        return;
    }

    enviarMissao2k.disabled = true;
    enviarMissao2k.textContent = "ENVIANDO...";

    try {

        const jogadorId = perfilAtual.id;
        const pasta = jogadorId + "/" + Date.now();

        const caminhoInicial = pasta + "/inicial";
        const caminhoFinal = pasta + "/final";

        const { error: erroInicial } = await supabaseClient
            .storage
            .from("comprovantes-missoes")
            .upload(caminhoInicial, printInicial, {
                contentType: printInicial.type
            });

        if (erroInicial) throw erroInicial;

        const { error: erroFinal } = await supabaseClient
            .storage
            .from("comprovantes-missoes")
            .upload(caminhoFinal, printFinal, {
                contentType: printFinal.type
            });

        if (erroFinal) throw erroFinal;

        const { error: erroRegistro } = await supabaseClient
            .from("envios_missoes")
            .insert({
                jogador_id: jogadorId,
                missao: "brawler_2k",
                brawler_nome: brawler,
                print_inicial: caminhoInicial,
                print_final: caminhoFinal,
                pontos: 0,
                status: "pendente"
            });

        if (erroRegistro) throw erroRegistro;

        alert("Comprovantes enviados com sucesso! Aguarde a avaliação.");

        document.getElementById("brawlerMissao2k").value = "";
        document.getElementById("printInicial2k").value = "";
        document.getElementById("printFinal2k").value = "";

    } catch (error) {

        console.error("Erro ao enviar missão:", error);
        alert(error.message || "Não foi possível enviar os comprovantes.");

    } finally {

        enviarMissao2k.disabled = false;
        enviarMissao2k.textContent = "ENVIAR COMPROVANTES";

    }

});
// ==========================================
// ENVIAR COMPROVANTES - MISSÃO DE TERÇA
// ==========================================

const enviarMissaoConta = document.getElementById("enviarMissaoConta");

enviarMissaoConta?.addEventListener("click", async () => {

    if (!perfilAtual?.id) {
        alert("Você precisa estar conectado para enviar a missão.");
        return;
    }

    if (new Date().getDay() !== 2) {
        alert("Essa missão só pode ser enviada na terça-feira.");
        return;
    }

    if (new Date().getHours() >= 23) {
        alert("O prazo para enviar essa missão terminou às 23h.");
        return;
    }

    const printInicial = document.getElementById("printInicialConta").files[0];
    const printFinal = document.getElementById("printFinalConta").files[0];

    if (!printInicial || !printFinal) {
        alert("Envie os dois comprovantes da sua conta.");
        return;
    }

    if (
        !printInicial.type.startsWith("image/") ||
        !printFinal.type.startsWith("image/")
    ) {
        alert("Os comprovantes precisam ser imagens.");
        return;
    }

    if (
        printInicial.size > 5 * 1024 * 1024 ||
        printFinal.size > 5 * 1024 * 1024
    ) {
        alert("Cada imagem deve ter no máximo 5 MB.");
        return;
    }

    enviarMissaoConta.disabled = true;
    enviarMissaoConta.textContent = "ENVIANDO...";

    try {

        const jogadorId = perfilAtual.id;
        const pasta = jogadorId + "/" + Date.now();

        const caminhoInicial = pasta + "/inicial";
        const caminhoFinal = pasta + "/final";

        const { error: erroInicial } = await supabaseClient
            .storage
            .from("comprovantes-missoes")
            .upload(caminhoInicial, printInicial, {
                contentType: printInicial.type
            });

        if (erroInicial) throw erroInicial;

        const { error: erroFinal } = await supabaseClient
            .storage
            .from("comprovantes-missoes")
            .upload(caminhoFinal, printFinal, {
                contentType: printFinal.type
            });

        if (erroFinal) throw erroFinal;

        const { error: erroRegistro } = await supabaseClient
            .from("envios_missoes")
            .insert({
                jogador_id: jogadorId,
                missao: "trofeus_conta",
                brawler_nome: null,
                print_inicial: caminhoInicial,
                print_final: caminhoFinal,
                pontos: 0,
                status: "pendente"
            });

        if (erroRegistro) throw erroRegistro;

        alert("Comprovantes enviados com sucesso! Aguarde a avaliação.");

        document.getElementById("printInicialConta").value = "";
        document.getElementById("printFinalConta").value = "";

    } catch (error) {

        console.error("Erro ao enviar missão:", error);
        alert(error.message || "Não foi possível enviar os comprovantes.");

    } finally {

        enviarMissaoConta.disabled = false;
        enviarMissaoConta.textContent = "ENVIAR COMPROVANTES";

    }

});
// ==========================================
// AVALIAÇÃO DE MISSÕES
// ==========================================

async function carregarEnviosPendentes() {

    const lista = document.getElementById("listaAvaliarMissoes");

    if (!lista) return;

    lista.textContent = "Carregando envios...";

    try {

        const { data: envios, error } = await supabaseClient
            .from("envios_missoes")
            .select("*")
            .eq("status", "pendente")
            .order("enviado_em", { ascending: true });

        if (error) throw error;

        if (!envios || envios.length === 0) {
            lista.textContent = "Não existem envios pendentes.";
            return;
        }

        lista.replaceChildren();

        for (const envio of envios) {

            const card = document.createElement("div");
            const { data: jogador, error: erroJogador } = await supabaseClient
    .from("perfis")
    .select("nome_usuario")
    .eq("id", envio.jogador_id)
    .maybeSingle();

if (erroJogador) throw erroJogador;

const nomeJogador = document.createElement("h3");
nomeJogador.textContent = "👤 Jogador: " +
    (jogador?.nome_usuario || "Nome não encontrado");

card.appendChild(nomeJogador);
            card.className = "content-card";

            const titulo = document.createElement("h3");
            titulo.textContent =
                envio.missao === "brawler_2k"
                    ? "🏆 Missão de segunda — Brawler para 2K"
                    : "⭐ Missão de terça — Troféus da conta";

            const brawler = document.createElement("p");
            brawler.textContent = envio.brawler_nome
                ? "Brawler: " + envio.brawler_nome
                : "Missão de troféus da conta";

            const status = document.createElement("p");
            status.textContent = "Status: Pendente";

            card.append(titulo, brawler, status);

            for (const [nome, caminho] of [
                ["Print inicial", envio.print_inicial],
                ["Print final", envio.print_final]
            ]) {

                const { data, error } = await supabaseClient
                    .storage
                    .from("comprovantes-missoes")
                    .createSignedUrl(caminho, 3600);

                if (error) throw error;

                const legenda = document.createElement("p");
                legenda.textContent = nome;

                const imagem = document.createElement("img");
                imagem.src = data.signedUrl;
                imagem.alt = nome;
                imagem.style.maxWidth = "250px";
                imagem.style.borderRadius = "10px";

                card.append(legenda, imagem);
            }
           const areaAvaliacao = document.createElement("div");

const campoPontos = document.createElement("input");
campoPontos.type = "number";
campoPontos.min = "0";
campoPontos.step = "1";
campoPontos.placeholder = "Digite os pontos";

const botaoAprovar = document.createElement("button");
botaoAprovar.textContent = "✅ Aprovar";

const botaoRejeitar = document.createElement("button");
botaoRejeitar.textContent = "❌ Rejeitar";

async function atualizarAvaliacao(status, pontos) {

    try {

        botaoAprovar.disabled = true;
        botaoRejeitar.disabled = true;

        const { data, error } = await supabaseClient
            .from("envios_missoes")
            .update({
    status: status,
    pontos: pontos,
    avaliado_em: new Date().toISOString()
})
            .eq("id", envio.id)
            .eq("status", "pendente")
            .select("id")
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            throw new Error("Este envio já foi avaliado ou não pode ser atualizado.");
        }

        alert(
            status === "aprovado"
                ? "Missão aprovada com sucesso!"
                : "Missão rejeitada!"
        );

        await carregarEnviosPendentes();await carregarEnviosPendentes();
await carregarHistoricoAvaliacoes();
    } catch (error) {

        console.error("Erro ao avaliar missão:", error);
        alert(error.message || "Não foi possível avaliar a missão.");

    } finally {

        botaoAprovar.disabled = false;
        botaoRejeitar.disabled = false;

    }
}

botaoAprovar.addEventListener("click", () => {

    const pontos = Number(campoPontos.value);

    if (campoPontos.value.trim() === "" ||
        !Number.isInteger(pontos) ||
        pontos < 0) {

        alert("Digite uma quantidade válida de pontos.");
        return;
    }

    if (!confirm("Deseja aprovar esta missão com " + pontos + " pontos?")) {
        return;
    }

    atualizarAvaliacao("aprovado", pontos);

});

botaoRejeitar.addEventListener("click", () => {

    if (!confirm("Tem certeza que deseja rejeitar esta missão?")) {
        return;
    }

    atualizarAvaliacao("rejeitado", 0);

});

areaAvaliacao.append(
    campoPontos,
    botaoAprovar,
    botaoRejeitar
);

card.appendChild(areaAvaliacao);

            lista.appendChild(card);
        }

    } catch (error) {

        console.error("Erro ao carregar missões:", error);
        lista.textContent = "Erro ao carregar os envios: " + error.message;

    }
}

async function carregarHistoricoAvaliacoes() {

    const listaAprovadas = document.getElementById("listaMissoesAprovadas");
    const listaRejeitadas = document.getElementById("listaMissoesRejeitadas");

    if (!listaAprovadas || !listaRejeitadas) return;

    listaAprovadas.textContent = "Carregando missões aprovadas...";
    listaRejeitadas.textContent = "Carregando missões rejeitadas...";

    try {

        const { data: envios, error } = await supabaseClient
            .from("envios_missoes")
            .select("*")
            .in("status", ["aprovado", "rejeitado"])
            .order("avaliado_em", { ascending: false });

        if (error) throw error;

        listaAprovadas.replaceChildren();
        listaRejeitadas.replaceChildren();

        const aprovadas = envios.filter(envio => envio.status === "aprovado");
        const rejeitadas = envios.filter(envio => envio.status === "rejeitado");

        async function criarCard(envio) {

            const card = document.createElement("div");
            card.className = "content-card";

            const { data: jogador, error: erroJogador } = await supabaseClient
                .from("perfis")
                .select("nome_usuario")
                .eq("id", envio.jogador_id)
                .maybeSingle();

            if (erroJogador) throw erroJogador;

            const nome = document.createElement("h3");
            nome.textContent = "👤 Jogador: " +
                (jogador?.nome_usuario || "Nome não encontrado");

            const missao = document.createElement("p");
            missao.textContent =
                envio.missao === "brawler_2k"
                    ? "🏆 Missão de segunda — Brawler para 2K"
                    : "⭐ Missão de terça — Troféus da conta";

            const brawler = document.createElement("p");
            brawler.textContent = envio.brawler_nome
                ? "Brawler: " + envio.brawler_nome
                : "Missão de troféus da conta";

            const pontos = document.createElement("p");
            pontos.textContent = "⭐ Pontos: " + (envio.pontos ?? 0);

            const data = document.createElement("p");
            data.textContent = envio.avaliado_em
                ? "📅 Avaliado em: " + new Date(envio.avaliado_em).toLocaleString("pt-BR")
                : "📅 Data da avaliação não registrada";

            card.append(nome, missao, brawler, pontos, data);

            return card;
        }

        for (const envio of aprovadas) {
            listaAprovadas.appendChild(await criarCard(envio));
        }

        for (const envio of rejeitadas) {
            listaRejeitadas.appendChild(await criarCard(envio));
        }

        if (aprovadas.length === 0) {
            listaAprovadas.textContent = "Nenhuma missão aprovada ainda.";
        }

        if (rejeitadas.length === 0) {
            listaRejeitadas.textContent = "Nenhuma missão rejeitada ainda.";
        }

    } catch (error) {

        console.error("Erro ao carregar histórico:", error);

        listaAprovadas.textContent = "Erro ao carregar: " + error.message;
        listaRejeitadas.textContent = "Erro ao carregar: " + error.message;

    }
}
// ==========================================
// ABRIR E FECHAR HISTÓRICO DE AVALIAÇÕES
// ==========================================

const abrirHistoricoAvaliacoes = document.getElementById(
    "abrirHistoricoAvaliacoes"
);

const voltarHistoricoAvaliacoes = document.getElementById(
    "voltarHistoricoAvaliacoes"
);

const conteudoHistoricoAvaliacoes = document.getElementById(
    "conteudoHistoricoAvaliacoes"
);

if (abrirHistoricoAvaliacoes && voltarHistoricoAvaliacoes && conteudoHistoricoAvaliacoes) {

    abrirHistoricoAvaliacoes.addEventListener("click", () => {
        abrirHistoricoAvaliacoes.classList.add("hidden");
        conteudoHistoricoAvaliacoes.classList.remove("hidden");
    });

    voltarHistoricoAvaliacoes.addEventListener("click", () => {
        conteudoHistoricoAvaliacoes.classList.add("hidden");
        abrirHistoricoAvaliacoes.classList.remove("hidden");
    });

}

// ==========================================
// JORNAL BRAWLCAJU - FILTRO DE NOTÍCIAS
// ==========================================

const filtroCategoriaNoticias = document.getElementById(
    "filtroCategoriaNoticias"
);

const listaNoticiasPublicadas = document.getElementById(
    "listaNoticiasPublicadas"
);

if (filtroCategoriaNoticias) {
    filtroCategoriaNoticias.addEventListener("change", () => {
        console.log(
            "Categoria selecionada:",
            filtroCategoriaNoticias.value
        );
    });
}
// ==========================================
// JORNAL BRAWLCAJU - CARREGAR NOTÍCIAS PENDENTES
// ==========================================


async function carregarNoticiasPendentes() {

    const lista = document.getElementById(
        "listaNoticiasPendentes"
    );

    if (!lista) return;

    lista.innerHTML = "<p>Carregando notícias pendentes...</p>";

    const { data, error } = await supabaseClient
        .from("noticias")
        .select("*")
        .eq("status", "pendente")
        .order("criado_em", { ascending: false });

    if (error) {
        console.error("Erro ao carregar notícias:", error);
        lista.innerHTML = "<p>Erro ao carregar notícias.</p>";
        return;
    }

    if (!data || data.length === 0) {
        lista.innerHTML = `
            <div class="news-empty-state">
                <span>📭</span>
                <p>Nenhuma notícia aguardando aprovação.</p>
            </div>
        `;
        return;
    }

    lista.innerHTML = "";

    data.forEach(noticia => {

        const card = document.createElement("div");
        card.className = "noticia-pendente";

        // IMAGEM
        if (noticia.imagem_url) {
            const imagem = document.createElement("img");
            imagem.src = noticia.imagem_url;
            imagem.alt = noticia.titulo || "Imagem da notícia";
            imagem.className = "noticia-pendente-imagem";

            imagem.onerror = () => {
                imagem.style.display = "none";
            };

            card.appendChild(imagem);
        }

        const conteudo = document.createElement("div");
        conteudo.className = "noticia-pendente-conteudo";

        // CATEGORIA
        const categoria = document.createElement("span");
        categoria.className = "noticia-pendente-categoria";
        categoria.textContent = noticia.categoria || "Sem categoria";

        // TÍTULO
        const titulo = document.createElement("h4");
        titulo.className = "noticia-pendente-titulo";
        titulo.textContent = noticia.titulo || "Sem título";

        // RESUMO
        const resumo = document.createElement("p");
        resumo.className = "noticia-pendente-resumo";
        resumo.textContent = noticia.resumo || "Sem resumo disponível.";

        // FONTE
        const fonte = document.createElement("small");
        fonte.className = "noticia-pendente-fonte";
        fonte.textContent = "Fonte: " + (noticia.fonte || "Não informada");

        // DATA
        const dataNoticia = document.createElement("small");
        dataNoticia.className = "noticia-pendente-data";

        if (noticia.criado_em) {
            dataNoticia.textContent =
                "Recebida em: " +
                new Date(noticia.criado_em).toLocaleDateString("pt-BR");
        }

        // INFORMAÇÕES
        conteudo.appendChild(categoria);
        conteudo.appendChild(titulo);
        conteudo.appendChild(resumo);
        conteudo.appendChild(fonte);

        if (noticia.criado_em) {
            conteudo.appendChild(dataNoticia);
        }

        // LINK ORIGINAL
        if (noticia.link_original) {
            const link = document.createElement("a");
            link.href = noticia.link_original;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "noticia-pendente-link";
            link.textContent = "🔗 Ver notícia original";
            conteudo.appendChild(link);
        }

        // AÇÕES
        const acoes = document.createElement("div");
        acoes.className = "noticia-pendente-acoes";

        const botaoAprovar = document.createElement("button");
        botaoAprovar.textContent = "✓ Aprovar";
        botaoAprovar.className = "noticia-pendente-aprovar";

        botaoAprovar.addEventListener("click", async () => {
            await atualizarStatusNoticia(noticia.id, "publicada");
        });

        const botaoRejeitar = document.createElement("button");
        botaoRejeitar.textContent = "✕ Rejeitar";
        botaoRejeitar.className = "noticia-pendente-rejeitar";

        botaoRejeitar.addEventListener("click", async () => {
            await atualizarStatusNoticia(noticia.id, "rejeitada");
        });

        acoes.appendChild(botaoAprovar);
        acoes.appendChild(botaoRejeitar);

        conteudo.appendChild(acoes);
        card.appendChild(conteudo);

        lista.appendChild(card);

    });

}

// ==========================================
// JORNAL BRAWLCAJU - CADASTRAR NOTÍCIA
// ==========================================

const botaoCadastrarNoticia = document.getElementById(
    "cadastrarNoticia"
);

if (botaoCadastrarNoticia) {

    botaoCadastrarNoticia.addEventListener("click", async () => {

        if (
            perfilAtual?.cargo !== "dono" ||
            perfilAtual?.status !== "aprovado"
        ) {
            alert("Somente o dono pode cadastrar notícias.");
            return;
        }

        const titulo = document.getElementById("tituloNoticia").value.trim();
        const resumo = document.getElementById("resumoNoticia").value.trim();
        const categoria = document.getElementById("categoriaNoticia").value;
        const imagem = document.getElementById("imagemNoticia").value.trim();
        const link = document.getElementById("linkNoticia").value.trim();
        const fonte = document.getElementById("fonteNoticia").value.trim();

        if (!titulo || !resumo) {
            alert("Preencha o título e o resumo da notícia.");
            return;
        }

        const { error } = await supabaseClient
            .from("noticias")
            .insert({
                titulo: titulo,
                resumo: resumo,
                categoria: categoria,
                imagem_url: imagem || null,
                link_original: link || null,
                fonte: fonte || null,
                status: "pendente"
            });

        if (error) {
            console.error("Erro ao cadastrar notícia:", error);
            alert("Não foi possível cadastrar a notícia.");
            return;
        }

        alert("Notícia cadastrada com sucesso!");

        document.getElementById("tituloNoticia").value = "";
        document.getElementById("resumoNoticia").value = "";
        document.getElementById("imagemNoticia").value = "";
        document.getElementById("linkNoticia").value = "";
        document.getElementById("fonteNoticia").value = "";

        await carregarNoticiasPendentes();

    });

}
// ==========================================
// JORNAL BRAWLCAJU - APROVAR OU REJEITAR
// ==========================================

async function atualizarStatusNoticia(id, novoStatus) {

    if (
        perfilAtual?.cargo !== "dono" ||
        perfilAtual?.status !== "aprovado"
    ) {
        alert("Somente o dono pode gerenciar notícias.");
        return;
    }

    const confirmacao = confirm(
        novoStatus === "publicada"
            ? "Deseja aprovar e publicar esta notícia?"
            : "Deseja realmente rejeitar esta notícia?"
    );

    if (!confirmacao) return;

    const { error } = await supabaseClient
        .from("noticias")
        .update({
            status: novoStatus,
            publicado_em: novoStatus === "publicada"
                ? new Date().toISOString()
                : null,
            atualizado_em: new Date().toISOString()
        })
        .eq("id", id);

    if (error) {
        console.error("Erro ao atualizar notícia:", error);
        alert("Não foi possível atualizar a notícia.");
        return;
    }

    alert(
        novoStatus === "publicada"
            ? "Notícia publicada com sucesso!"
            : "Notícia rejeitada com sucesso!"
    );

    await carregarNoticiasPendentes();
}
// ==========================================
// JORNAL BRAWLCAJU - NOTÍCIAS PUBLICADAS
// ==========================================


async function carregarNoticiasPublicadas() {

    const lista = document.getElementById(
        "listaNoticiasPublicadas"
    );

    if (!lista) return;

    lista.innerHTML = "<p>Carregando notícias...</p>";

    const { data, error } = await supabaseClient
        .from("noticias")
        .select("*")
        .eq("status", "publicada")
        .order("publicado_em", { ascending: false });

    if (error) {
        console.error("Erro ao carregar notícias:", error);
        lista.innerHTML = "<p>Erro ao carregar notícias.</p>";
        return;
    }

    if (!data || data.length === 0) {
        lista.innerHTML = "<p>Nenhuma notícia publicada ainda.</p>";
        return;
    }

    lista.innerHTML = "";

    data.forEach(noticia => {

        const card = document.createElement("article");
        card.className = "noticia-publicada";

        // CABEÇALHO
        const cabecalho = document.createElement("div");
        cabecalho.className = "noticia-card-header";

        const categoria = document.createElement("span");
        categoria.className = "noticia-categoria";
        categoria.textContent = noticia.categoria || "Notícia";

        const dataPublicacao = document.createElement("small");
        dataPublicacao.className = "noticia-data";

        dataPublicacao.textContent = noticia.publicado_em
            ? new Date(noticia.publicado_em).toLocaleDateString("pt-BR")
            : "";

        cabecalho.appendChild(categoria);
        cabecalho.appendChild(dataPublicacao);

        // IMAGEM
        if (noticia.imagem_url) {

            const imagem = document.createElement("img");
            imagem.className = "noticia-imagem";
            imagem.src = noticia.imagem_url;
            imagem.alt = noticia.titulo || "Imagem da notícia";
            imagem.loading = "lazy";

            imagem.onerror = () => {
                imagem.style.display = "none";
            };

            card.appendChild(imagem);
        }

        // CONTEÚDO
        const conteudo = document.createElement("div");
        conteudo.className = "noticia-conteudo";

        const titulo = document.createElement("h3");
        titulo.className = "noticia-titulo";
        titulo.textContent = noticia.titulo;

        const resumo = document.createElement("p");
        resumo.className = "noticia-resumo";
        resumo.textContent = noticia.resumo;

        conteudo.appendChild(cabecalho);
        conteudo.appendChild(titulo);
        conteudo.appendChild(resumo);

        // FONTE
        if (noticia.fonte) {

            const fonte = document.createElement("small");
            fonte.className = "noticia-fonte";
            fonte.textContent = "Fonte: " + noticia.fonte;

            conteudo.appendChild(fonte);
        }

        // LINK ORIGINAL
        if (noticia.link_original) {

            const link = document.createElement("a");

            link.className = "noticia-link";
            link.href = noticia.link_original;
            link.textContent = "Ler notícia completa →";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            conteudo.appendChild(link);
        }


// GERENCIAMENTO DA NOTÍCIA

if (
    perfilAtual?.cargo === "dono" &&
    perfilAtual?.status === "aprovado"
) {

    const acoes = document.createElement("div");
    acoes.className = "noticia-acoes";

    const botaoEditar = document.createElement("button");
    botaoEditar.type = "button";
    botaoEditar.className = "noticia-btn-editar";
    botaoEditar.textContent = "✏️ Editar";

    botaoEditar.addEventListener("click", () => {
        editarNoticia(noticia);
    });

    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.className = "noticia-btn-excluir";
    botaoExcluir.textContent = "🗑️ Excluir";

    botaoExcluir.addEventListener("click", () => {
        excluirNoticia(noticia.id);
    });

    acoes.appendChild(botaoEditar);
    acoes.appendChild(botaoExcluir);

    conteudo.appendChild(acoes);
}

        card.appendChild(conteudo);
        lista.appendChild(card);

    });
}


// ==========================================
// BRAWLCAJU - EDITAR NOTÍCIA
// ==========================================

async function editarNoticia(noticia) {

    if (
        perfilAtual?.cargo !== "dono" ||
        perfilAtual?.status !== "aprovado"
    ) {
        alert("Somente o dono pode editar notícias.");
        return;
    }

    const titulo = prompt("Digite o novo título:", noticia.titulo);

    if (titulo === null) return;

    const resumo = prompt("Digite o novo resumo:", noticia.resumo);

    if (resumo === null) return;

    const categoria = prompt(
        "Digite a nova categoria:",
        noticia.categoria || ""
    );

    if (categoria === null) return;

    const imagem = prompt(
        "Digite a URL da nova imagem:",
        noticia.imagem_url || ""
    );

    if (imagem === null) return;

    const fonte = prompt(
        "Digite a nova fonte:",
        noticia.fonte || ""
    );

    if (fonte === null) return;

    const link = prompt(
        "Digite o novo link original:",
        noticia.link_original || ""
    );

    if (link === null) return;

    if (!titulo.trim() || !resumo.trim()) {
        alert("O título e o resumo são obrigatórios.");
        return;
    }

    const confirmacao = confirm(
        "Deseja salvar as alterações desta notícia?"
    );

    if (!confirmacao) return;

    const { error } = await supabaseClient
        .from("noticias")
        .update({
            titulo: titulo.trim(),
            resumo: resumo.trim(),
            categoria: categoria.trim(),
            imagem_url: imagem.trim() || null,
            fonte: fonte.trim() || null,
            link_original: link.trim() || null,
            atualizado_em: new Date().toISOString()
        })
        .eq("id", noticia.id);

    if (error) {
        console.error("Erro ao editar notícia:", error);
        alert("Não foi possível editar a notícia.");
        return;
    }

    alert("Notícia editada com sucesso!");

    await carregarNoticiasPublicadas();
}


// ==========================================
// BRAWLCAJU - EXCLUIR NOTÍCIA
// ==========================================

async function excluirNoticia(id) {

    if (
        perfilAtual?.cargo !== "dono" ||
        perfilAtual?.status !== "aprovado"
    ) {
        alert("Somente o dono pode excluir notícias.");
        return;
    }

    const confirmacao = confirm(
        "Tem certeza que deseja excluir esta notícia?\n\nEssa ação não poderá ser desfeita."
    );

    if (!confirmacao) return;

    const { error } = await supabaseClient
        .from("noticias")
        .delete()
        .eq("id", id);

    if (error) {
        console.error("Erro ao excluir notícia:", error);
        alert("Não foi possível excluir a notícia.");
        return;
    }

    alert("Notícia excluída com sucesso!");

    await carregarNoticiasPublicadas();
}

// ==========================================
// TEMA DO BRAWLCAJU
// ==========================================

const botoesTema = document.querySelectorAll(".theme-option");

function aplicarTema(tema) {

    document.body.classList.remove("theme-dark", "theme-light");
    document.body.classList.add(`theme-${tema}`);

    botoesTema.forEach(botao => {
        botao.classList.toggle(
            "active",
            botao.dataset.theme === tema
        );
    });

    localStorage.setItem("brawlcaju-tema", tema);
}

// Carregar tema salvo
const temaSalvo = localStorage.getItem("brawlcaju-tema") || "dark";

aplicarTema(temaSalvo);

// Trocar tema ao clicar
botoesTema.forEach(botao => {
    botao.addEventListener("click", () => {
        aplicarTema(botao.dataset.theme);
    });
});