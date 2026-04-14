using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;

namespace FI.AtividadeEntrevista.BLL.Validations
{
    public class CpfAttribute : ValidationAttribute
    {
        protected override ValidationResult IsValid(object value, ValidationContext validationContext)
        {
            var cpf = value as string;

            if (string.IsNullOrEmpty(cpf))
                return ValidationResult.Success; // [Required] cuida disso se necessário

            if (!CpfHelper.ValidarCPF(cpf))
                return new ValidationResult("CPF Inválido.");

            return ValidationResult.Success;
        }

    }
}
