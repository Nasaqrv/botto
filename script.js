
<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Arrecadação - Meio Ambiente</title>

    <link rel="stylesheet" href="style.css">

    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"
        rel="stylesheet">

</head>

<body>

    <!-- MENU -->
    <header class="container py-4">

        <h1 class="text-success text-center">
            Ajude a arrecadar dinheiro para o meio ambiente
        </h1>

        <nav class="text-center mt-3">

            <a href="./login/login.html" class="btn btn-success">
                Entrar
            </a>

            <a href="./cadastro/" class="btn btn-outline-success">
                Cadastro
            </a>

        </nav>

    </header>

    <main class="container">

        <!-- ALERT -->
        <div class="alert alert-success alert-dismissible fade show" role="alert">
            🌱 Ajude a preservar o meio ambiente!
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>


        <!-- CAROUSEL -->
        <h2 class="text-center">Preserve a natureza</h2>

        <div id="carouselNatureza" class="carousel slide mb-5">

            <div class="carousel-inner">

                <div class="carousel-item active">
                    <div class="bg-success text-white text-center p-5">
                        <h2>Cuide do meio ambiente</h2>
                        <p>Pequenas atitudes fazem a diferença!</p>
                    </div>
                </div>

                <div class="carousel-item">
                    <div class="bg-primary text-white text-center p-5">
                        <h2>Economize água</h2>
                        <p>Preserve esse recurso tão importante.</p>
                    </div>
                </div>

                <div class="carousel-item">
                    <div class="bg-warning text-dark text-center p-5">
                        <h2>Recicle!</h2>
                        <p>Ajude a construir um planeta melhor.</p>
                    </div>
                </div>

            </div>

            <button class="carousel-control-prev" type="button"
                data-bs-target="#carouselNatureza" data-bs-slide="prev">
                <span class="carousel-control-prev-icon"></span>
            </button>

            <button class="carousel-control-next" type="button"
                data-bs-target="#carouselNatureza" data-bs-slide="next">
                <span class="carousel-control-next-icon"></span>
            </button>

        </div>


        <!-- ACCORDION -->
        <h2 class="text-center">Saiba mais</h2>

        <div class="accordion mb-5" id="accordionNatureza">

            <div class="accordion-item">

                <h2 class="accordion-header">
                    <button class="accordion-button" type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#itemUm">
                        Por que cuidar do meio ambiente?
                    </button>
                </h2>

                <div id="itemUm" class="accordion-collapse collapse show"
                    data-bs-parent="#accordionNatureza">

                    <div class="accordion-body">
                        Porque a natureza é essencial para a vida de todos
                        os seres vivos.
                    </div>

                </div>

            </div>

            <div class="accordion-item">

                <h2 class="accordion-header">
                    <button class="accordion-button collapsed" type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#itemDois">
                        Como podemos ajudar?
                    </button>
                </h2>

                <div id="itemDois" class="accordion-collapse collapse"
                    data-bs-parent="#accordionNatureza">

                    <div class="accordion-body">
                        Podemos reciclar, economizar água e plantar árvores.
                    </div>

                </div>

            </div>

        </div>


        <!-- COLLAPSE -->
        <h2>Conheça nosso projeto</h2>

        <button class="btn btn-success mb-3" type="button"
            data-bs-toggle="collapse" data-bs-target="#projeto">
            Ver informações
        </button>

        <div class="collapse mb-4" id="projeto">

            <div class="card card-body">
                Nosso projeto busca arrecadar dinheiro através da venda
                de produtos para ajudar na preservação do meio ambiente.
            </div>

        </div>


        <!-- DROPDOWN -->
        <div class="dropdown mb-5">

            <button class="btn btn-secondary dropdown-toggle"
                type="button" data-bs-toggle="dropdown">
                Mais opções
            </button>

            <ul class="dropdown-menu">

                <li>
                    <a class="dropdown-item" href="./login/login.html">
                        Entrar
                    </a>
                </li>

                <li>
                    <a class="dropdown-item" href="./cadastro/">
                        Cadastrar
                    </a>
                </li>

            </ul>

        </div>


        <!-- PRODUTOS -->
        <h2 class="text-center">Nossos produtos</h2>

        <div class="row g-4 mb-5">

            <div class="col-md-6">

                <div class="card h-100">

                    <img src="./img/images (3).jpg"
                        class="card-img-top" alt="Boné">

                    <div class="card-body">

                        <h5 class="card-title">Boné</h5>

                        <p class="card-text">
                            Boné de Hora de Aventura.
                        </p>

                        <p><strong>Preço: R$ 49,90</strong></p>

                        <a href="./login/login.html"
                            class="btn btn-success">
                            Comprar
                        </a>

                    </div>

                </div>

            </div>


            <div class="col-md-6">

                <div class="card h-100">

                    <img src="./img/six seven.jpg"
                        class="card-img-top" alt="Caneca">

                    <div class="card-body">

                        <h5 class="card-title">Caneca Básica</h5>

                        <p class="card-text">
                            Caneca confortável, ideal para o dia a dia.
                        </p>

                        <p><strong>Preço: R$ 49,90</strong></p>

                        <a href="./login/login.html"
                            class="btn btn-success">
                            Comprar
                        </a>

                    </div>

                </div>

            </div>

        </div>


        <!-- BUTTONS -->
        <h2>Botões Bootstrap</h2>

        <button class="btn btn-success">Sucesso</button>

        <button class="btn btn-primary">Informações</button>

        <button class="btn btn-warning">Atenção</button>


        <!-- POPOVER -->
        <h2 class="mt-5">Popover</h2>

        <button type="button" class="btn btn-info"
            data-bs-toggle="popover"
            data-bs-title="Meio ambiente"
            data-bs-content="Ajude a cuidar do nosso planeta!">
            Clique para saber mais
        </button>


        <!-- TOOLTIP -->
        <h2 class="mt-5">Tooltip</h2>

        <button type="button" class="btn btn-dark"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            title="Obrigado por apoiar nosso projeto!">
            Passe o mouse aqui
        </button>


        <!-- PROGRESS -->
        <h2 class="mt-5">Progresso da arrecadação</h2>

        <div class="progress mb-5" role="progressbar"
            aria-label="Progresso da arrecadação"
            aria-valuenow="70" aria-valuemin="0" aria-valuemax="100">

            <div class="progress-bar bg-success" style="width: 70%">
                70%
            </div>

        </div>

    </main>


    <!-- FOOTER -->
    <footer class="bg-success text-white text-center p-4">

        <p>
            © 2026 Minha Loja Virtual.
            Todos os direitos reservados.
        </p>

    </footer>


    <!-- Bootstrap JavaScript -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"></script>

    <!-- Ativar Popovers e Tooltips -->
    <script>

        const popoverTriggerList =
            document.querySelectorAll('[data-bs-toggle="popover"]');

        [...popoverTriggerList].map(element =>
            new bootstrap.Popover(element)
        );

        const tooltipTriggerList =
            document.querySelectorAll('[data-bs-toggle="tooltip"]');

        [...tooltipTriggerList].map(element =>
            new bootstrap.Tooltip(element)
        );

    </script>

</body>

</html>
