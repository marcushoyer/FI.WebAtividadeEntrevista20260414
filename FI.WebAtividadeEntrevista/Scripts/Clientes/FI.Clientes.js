//Fi.Clintes.js
$(document).ready(function () {

    // 1. Formatação do CPF (Usa a função do util.js validada no console)
    $('#CPF').blur(function () {
        let campo = $(this);
        let valor = campo.val().replace(/\D/g, "");
        if (valor.length === 11) {
            campo.val(formatarCPF(valor));
        }
    });

    // 2. Formatação do CEP ao sair do campo
    $('#CEP').blur(function () {
        let campo = $(this);
        let valor = campo.val().replace(/\D/g, "");
        if (valor.length === 8) {
            campo.val(valor.replace(/^(\d{5})(\d{3}).*/, "$1-$2"));
        }
    });

    // 3. Formatação inicial (Executa ao carregar para telas de Alteração)
    if ($('#CPF').val()) {
        $('#CPF').val(formatarCPF($('#CPF').val()));
    }
    if ($('#CEP').val()) {
        let cepAtual = $('#CEP').val().replace(/\D/g, "");
        if (cepAtual.length === 8) {
            $('#CEP').val(cepAtual.replace(/^(\d{5})(\d{3}).*/, "$1-$2"));
        }
    }

    $('#formCadastro').submit(function (e) {
        e.preventDefault();

        // Limpeza para envio de dados puros ao servidor
        let cpfLimpo = $(this).find("#CPF").val().replace(/\D/g, '');
        let cepLimpo = $(this).find("#CEP").val().replace(/\D/g, '');

        $.ajax({
            url: urlPost,
            method: "POST",
            data: {
                "ID": $(this).find("#Id").val(), // Importante para Alteração
                "NOME": $(this).find("#Nome").val(),
                "CEP": cepLimpo,
                "Email": $(this).find("#Email").val(),
                "Sobrenome": $(this).find("#Sobrenome").val(),
                "Nacionalidade": $(this).find("#Nacionalidade").val(),
                "Estado": $(this).find("#Estado").val(),
                "Cidade": $(this).find("#Cidade").val(),
                "Logradouro": $(this).find("#Logradouro").val(),
                "Telefone": $(this).find("#Telefone").val(),
                "CPF": cpfLimpo
            },
            error: function (r) {
                if (r.status == 400)
                    ModalDialog("Ocorreu um erro", r.responseJSON);
                else if (r.status == 500)
                    ModalDialog("Ocorreu um erro", "Ocorreu um erro interno no servidor.");
            },
            success: function (r) {
                ModalDialog("Sucesso!", r);
                // Apenas reseta se não for tela de alteração (onde a URL geralmente contém o ID)
                if (!window.location.href.toLowerCase().includes("alterar")) {
                    $("#formCadastro")[0].reset();
                }
            }
        });
    });
});

function ModalDialog(titulo, texto) {
    var random = Math.random().toString().replace('.', '');
    var modalHtml = '<div id="' + random + '" class="modal fade">' +
        '        <div class="modal-dialog">' +
        '            <div class="modal-content">' +
        '                <div class="modal-header">' +
        '                    <button type="button" class="close" data-dismiss="modal" aria-hidden="true">×</button>' +
        '                    <h4 class="modal-title">' + titulo + '</h4>' +
        '                </div>' +
        '                <div class="modal-body">' +
        '                    <p>' + texto + '</p>' +
        '                </div>' +
        '                <div class="modal-footer">' +
        '                    <button type="button" class="btn btn-default" data-dismiss="modal">Fechar</button>' +
        '                </div>' +
        '            </div>' +
        '  </div>' +
        '</div> ';

    $('body').append(modalHtml);
    $('#' + random).modal('show');
}