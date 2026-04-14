function formatarCPF(cpf) {

    console.log("Valor recebido para formatação:", cpf);

    cpf = cpf.replace(/\D/g, ""); // Remove tudo que não é dígito

    if (cpf.length <= 11) {
        return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/g, "$1.$2.$3-$4");
    }
    return cpf;
}

function formatarCEP(cep) {
    return cep.replace(/\D/g, "").replace(/^(\d{5})(\d{3}).*/, "$1-$2");
}
