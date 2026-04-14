$(document).ready(function () {

    // 1. Abrir modal e carregar a lista
    $("#btnBeneficiarios").click(function () {
        let idCliente = $("#Id").val();
        console.log("ID do Cliente:", idCliente);

        if (!idCliente || idCliente == 0) {
            ModalDialog("Atenção", "Salve o cliente antes de adicionar beneficiários.");
            return;
        }

        $("#modalBeneficiarios").modal("show");
        carregarBeneficiarios(idCliente);
    });

    // 2. Lógica para Incluir ou Alterar com Validação de CPF
    $("#btnIncluir").click(function () {
        let id = $("#IdBeneficiario").val();
        let idCliente = $("#Id").val();
        let cpfOriginal = $("#CPFBeneficiario").val();
        let nome = $("#NomeBeneficiario").val();

        // Validação básica de preenchimento (Front-end)
        if (!cpfOriginal || !nome) {
            ModalDialog("Atenção", "Preencha o CPF e o Nome do beneficiário.");
            return;
        }

        // --- INÍCIO DA VALIDAÇÃO REMOTA ---
        // Chamamos a nova controller antes de prosseguir
        $.get("/Validacao/ValidarCPF", { cpf: cpfOriginal }, function (res) {
            if (res.valido) {
                // Se o C# retornar que é válido, prosseguimos com o salvamento
                executarSalvarBeneficiario(id, idCliente, cpfOriginal, nome);
            } else {
                ModalDialog("CPF Inválido", "O CPF informado não é válido de acordo com as regras de negócio.");
                $("#CPFBeneficiario").focus();
            }
        }).fail(function () {
            ModalDialog("Erro", "Não foi possível validar o CPF no servidor.");
        });
        // --- FIM DA VALIDAÇÃO REMOTA ---
    });

});

// 3. Função isolada para o AJAX de salvamento (Inclusão ou Alteração)
function executarSalvarBeneficiario(id, idCliente, cpfOriginal, nome) {
    let cpfLimpo = cpfOriginal.replace(/\D/g, '');
    let url = id ? "/Beneficiario/Alterar" : "/Beneficiario/Incluir";

    $.ajax({
        url: url,
        method: "POST",
        data: {
            Id: id,
            CPF: cpfLimpo,
            Nome: nome,
            IdCliente: idCliente
        },
        success: function (res) {
            if (res.sucesso) {
                limparCampos();
                carregarBeneficiarios(idCliente);
            } else {
                ModalDialog("Erro", res.mensagem);
            }
        },
        error: function () {
            ModalDialog("Erro", "Erro ao processar a requisição de beneficiário.");
        }
    });
}

// 4. Função para listar beneficiários na grade do modal
function carregarBeneficiarios(idCliente) {
    $.get("/Beneficiario/Listar", { idCliente: idCliente }, function (data) {
        let tbody = $("#gridBeneficiarios tbody");
        tbody.empty();

        data.forEach(function (b) {

            // Formatando o CPF do beneficiário antes de exibir
            var cpfFormatado = typeof formatarCPF === "function" ? formatarCPF(b.CPF) : b.CPF;

            tbody.append(`
                <tr>
                    <td>${cpfFormatado}</td>
                    <td>${b.Nome}</td>
                    <td>
                        <button class="btn btn-primary btn-sm" onclick="editar(${b.Id}, '${b.CPF}', '${b.Nome}')">Alterar</button>
                        <button class="btn btn-danger btn-sm" onclick="excluir(${b.Id})">Excluir</button>
                    </td>
                </tr>
            `);
        });
    });
}

// 5. Função para carregar os dados nos campos para edição
function editar(id, cpf, nome) {
    $("#IdBeneficiario").val(id);
    $("#CPFBeneficiario").val(cpf);
    $("#NomeBeneficiario").val(nome);
    $("#btnIncluir").text("Alterar");
}

// 6. Função para exclusão
function excluir(id) {
    if (!confirm("Deseja realmente excluir este beneficiário?")) return;

    $.post("/Beneficiario/Excluir", { id: id }, function (res) {
        let idCliente = $("#Id").val();
        if (res.sucesso) {
            carregarBeneficiarios(idCliente);
        } else {
            ModalDialog("Erro", res.mensagem);
        }
    });
}

// 7. Função para resetar o formulário do modal
function limparCampos() {
    $("#IdBeneficiario").val("");
    $("#CPFBeneficiario").val("");
    $("#NomeBeneficiario").val("");
    $("#btnIncluir").text("Incluir");
}

// Formata o CPF quando o usuário sai do campo
$("#CPFBeneficiario").blur(function () {
    let campo = $(this);
    let valor = campo.val().replace(/\D/g, "");

    if (valor.length === 11) {
        campo.val(formatarCPF(valor));
    } else if (valor.length > 0) {
        // Opcional: Avisar se o CPF estiver incompleto
        ModalDialog("Atenção", "CPF incompleto. Digite os 11 dígitos.");
    }
});