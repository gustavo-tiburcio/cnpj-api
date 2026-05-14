import { useState } from "react";

function App() {
  const [cnpj, setCnpj] = useState("");
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validationCNPJ = async () => {
    try {
      setLoading(true);
      setError("");
      setCompany(null);

      const CNPJ = cnpj.replace(/\D/g, "");

      const response = await fetch(
        `https://brasilapi.com.br/api/cnpj/v1/${CNPJ}`
      );

      if (!response.ok) {
        throw new Error("CNPJ não encontrado");
      }

      const data = await response.json();

      setCompany(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-zinc-300 px-4">
      <div className="w-full max-w-md rounded-2xl bg-zinc-300 p-8 shadow-2xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-black">
            Login Empresarial
          </h1>

          <p className="mt-2 text-zinc-600">
            Consulte automaticamente os dados da empresa.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="cnpj"
              className="mb-2 block text-sm text-zinc-300"
            >
              CNPJ
            </label>

            <input
              type="text"
              id="cnpj"
              value={cnpj}
              onChange={(e) => setCnpj(e.target.value)}
              placeholder="00.000.000/0001-00"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-300 px-4 py-3 text-black outline-none transition focus:border-green-600"
            />
          </div>

          <button
            onClick={validationCNPJ}
            disabled={loading}
            className="w-full rounded-xl bg-green-600 py-3 font-semibold text-black transition hover:bg-amber-300 disabled:opacity-50"
          >
            {loading ? "Consultando..." : "Entrar"}
          </button>

          {error && (
            <div className="rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {company && (
            <div className="rounded-xl outline-1 bg-zinc-100 p-4 shadow-20xl">
              <h2 className="text-lg font-semibold text-black">
                {company.razao_social}
              </h2>

              <p className="mt-2 text-sm text-zinc-700">
                Nome fantasia: {company.nome_fantasia || "Não informado"}
              </p>

              <p className="text-sm text-zinc-700">
                Cidade: {company.municipio} - {company.uf}
              </p>

              <p className="text-sm text-zinc-700">
                Situação: {company.descricao_situacao_cadastral}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;