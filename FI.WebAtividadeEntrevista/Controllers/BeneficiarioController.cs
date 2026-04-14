using FI.AtividadeEntrevista.BLL;
using FI.AtividadeEntrevista.DML;
using System;
using System.Web.Mvc;

namespace WebAtividadeEntrevista.Controllers
{
    public class BeneficiarioController : Controller
    {
        private BoBeneficiario bo = new BoBeneficiario();

        [HttpPost]
        public JsonResult Incluir(Beneficiario model)
        {
            try
            {
                // Validação de Duplicidade: Verifica se o CPF já existe para este cliente
                if (bo.VerificarExistencia(model.CPF, model.IdCliente))
                {
                    return Json(new { sucesso = false, mensagem = "Este CPF já está cadastrado para este cliente." });
                }

                var id = bo.Incluir(model);
                return Json(new { sucesso = true, id = id });
            }
            catch (Exception ex)
            {
                return Json(new { sucesso = false, mensagem = "Erro ao incluir beneficiário: " + ex.Message });
            }
        }

        [HttpPost]
        public JsonResult Alterar(Beneficiario model)
        {
            try
            {
                //Neste caso vamos tratar a duplicidade no banco de dados pelo indice único, pois o cliente
                //pode querer alterar o CPF do beneficiário para um outro CPF que já exista, e nesse caso
                //a validação da BLL não irá passar, mas o banco irá lançar a exceção de violação de chave única,
                //e assim podemos tratar essa exceção para retornar uma mensagem amigável para o usuário.

                bo.Alterar(model);
                return Json(new { sucesso = true });
            }
            catch (Exception ex)
            {
                // Tratamento específico para a Constraint do Banco (caso a validação da BLL passe)
                if (ex.Message.Contains("UQ_Beneficiario_CPF_Cliente") || ex.Message.Contains("Violation of UNIQUE KEY"))
                {
                    return Json(new { sucesso = false, mensagem = "Este CPF já está cadastrado para este cliente." });
                }

                return Json(new { sucesso = false, mensagem = "Erro ao alterar beneficiário: " + ex.Message });
            }
        }

        [HttpPost]
        public JsonResult Excluir(long id)
        {
            try
            {
                bo.Excluir(id);
                return Json(new { sucesso = true });
            }
            catch (Exception ex)
            {
                return Json(new { sucesso = false, mensagem = ex.Message });
            }
        }

        [HttpGet]
        public JsonResult Listar(long idCliente)
        {
            var lista = bo.ListarPorCliente(idCliente);
            return Json(lista, JsonRequestBehavior.AllowGet);
        }
    }
}