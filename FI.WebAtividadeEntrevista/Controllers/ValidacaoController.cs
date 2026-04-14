using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace FI.WebAtividadeEntrevista.Controllers
{
    public class ValidacaoController : Controller
    {
        [HttpGet]
        public JsonResult ValidarCPF(string cpf)
        {
            // Instancia a classe de validação. Se fosse em .Net 10 usaria injeção de dependência, mas aqui vamos instanciar diretamente.
            //O ideal seria usar interfaces e injeção de dependência para tornar o código mais testável e flexível, mas para simplificar, vamos instanciar diretamente a classe de validação.

            var validator = new FI.AtividadeEntrevista.BLL.Validations.CpfAttribute();

            // Chamamos o método ValidarCPF via um método público ou 
            // Aqui usa a mesma lógica que está CpfAttribute,assim tanto o atributo [Cpf]
            // quanto esta Controller usam o mesmo código.

            bool isValid = FI.AtividadeEntrevista.BLL.Validations.CpfHelper.ValidarCPF(cpf);

            return Json(new { valido = isValid }, JsonRequestBehavior.AllowGet);
        }

    }
}