$(document).ready(function () {

    // Abrir modal
    $("#btnBeneficiarios").click(function () {

        let idCliente = $("#Id").val();

        if (!idCliente || idCliente == 0) {
            ModalDialog("Atenção", "Salve o cliente antes de adicionar beneficiários.");
            return;
        }

        $("#modalBeneficiarios").modal("show");
        carregarBeneficiarios(idCliente);
    });

    // Incluir ou alterar
    $("#btnIncluir").click(function () {

        let id = $("#IdBeneficiario").val();
        let idCliente = $("#Id").val();

        let url = id ? "/Beneficiario/Alterar" : "/Beneficiario/Incluir";

        $.ajax({
            url: url,
            method: "POST",
            data: {
                Id: id,
                CPF: $("#CPFBeneficiario").val(),
                Nome: $("#NomeBeneficiario").val(),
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
                ModalDialog("Erro", "Erro ao salvar beneficiário.");
            }
        });
    });

});

function carregarBeneficiarios(idCliente) {

    $.get("/Beneficiario/Listar", { idCliente: idCliente }, function (data) {

        let tbody = $("#gridBeneficiarios tbody");
        tbody.empty();

        data.forEach(function (b) {

            tbody.append(`
                <tr>
                    <td>${b.CPF}</td>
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

function editar(id, cpf, nome) {
    $("#IdBeneficiario").val(id);
    $("#CPFBeneficiario").val(cpf);
    $("#NomeBeneficiario").val(nome);
}

function excluir(id) {

    $.post("/Beneficiario/Excluir", { id: id }, function (res) {

        let idCliente = $("#Id").val();

        if (res.sucesso) {
            carregarBeneficiarios(idCliente);
        } else {
            ModalDialog("Erro", res.mensagem);
        }
    });
}

function limparCampos() {
    $("#IdBeneficiario").val("");
    $("#CPFBeneficiario").val("");
    $("#NomeBeneficiario").val("");
}