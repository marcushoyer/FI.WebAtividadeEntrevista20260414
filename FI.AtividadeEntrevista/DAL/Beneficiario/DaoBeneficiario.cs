// FI.AtividadeEntrevista/DAL/DaoBeneficiario.cs
using FI.AtividadeEntrevista.DML;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;

namespace FI.AtividadeEntrevista.DAL
{
    internal class DaoBeneficiario : AcessoDados
    {
        internal long Incluir(Beneficiario beneficiario)
        {
            var parametros = new List<SqlParameter>
            {
                new SqlParameter("CPF", beneficiario.CPF),
                new SqlParameter("NOME", beneficiario.Nome),
                new SqlParameter("IDCLIENTE", beneficiario.IdCliente)
            };

            DataSet ds = base.Consultar("FI_SP_IncBeneficiario", parametros);
            long ret = 0;
            if (ds.Tables[0].Rows.Count > 0)
                long.TryParse(ds.Tables[0].Rows[0][0].ToString(), out ret);
            return ret;
        }

        internal void Alterar(Beneficiario beneficiario)
        {
            var parametros = new List<SqlParameter>
            {
                new SqlParameter("ID", beneficiario.Id),
                new SqlParameter("CPF", beneficiario.CPF),
                new SqlParameter("NOME", beneficiario.Nome)
            };

            base.Executar("FI_SP_AltBeneficiario", parametros);
        }

        internal void Excluir(long id)
        {
            var parametros = new List<SqlParameter>
            {
                new SqlParameter("ID", id)
            };

            base.Executar("FI_SP_DelBeneficiario", parametros);
        }

        internal List<Beneficiario> Listar(long idCliente)
        {
            var parametros = new List<SqlParameter>
            {
                new SqlParameter("IDCLIENTE", idCliente)
            };

            DataSet ds = base.Consultar("FI_SP_ListBeneficiario", parametros);
            return Converter(ds);
        }

        private List<Beneficiario> Converter(DataSet ds)
        {
            var lista = new List<Beneficiario>();
            if (ds != null && ds.Tables.Count > 0 && ds.Tables[0].Rows.Count > 0)
            {
                foreach (DataRow row in ds.Tables[0].Rows)
                {
                    lista.Add(new Beneficiario
                    {
                        Id = row.Field<long>("ID"),
                        CPF = row.Field<string>("CPF"),
                        Nome = row.Field<string>("NOME"),
                        IdCliente = row.Field<long>("IDCLIENTE")
                    });
                }
            }
            return lista;
        }

        internal bool VerificarExistencia(string cpf, long idCliente, long? id = null)
        {
            var parametros = new List<SqlParameter>
        {
            new SqlParameter("CPF", cpf),
            new SqlParameter("IDCLIENTE", idCliente),
            new SqlParameter("ID", (object)id ?? DBNull.Value)
        };

            DataSet ds = base.Consultar("FI_SP_VerificaBeneficiario", parametros);

            return ds.Tables[0].Rows.Count > 0;
        }
    }
}