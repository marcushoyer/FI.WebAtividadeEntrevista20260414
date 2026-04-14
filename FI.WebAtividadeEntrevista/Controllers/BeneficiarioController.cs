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
                var id = bo.Incluir(model);
                return Json(new { sucesso = true, id = id });
            }
            catch (Exception ex)
            {
                return Json(new { sucesso = false, mensagem = ex.Message });
            }
        }

        [HttpPost]
        public JsonResult Alterar(Beneficiario model)
        {
            try
            {
                bo.Alterar(model);
                return Json(new { sucesso = true });
            }
            catch (Exception ex)
            {
                return Json(new { sucesso = false, mensagem = ex.Message });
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