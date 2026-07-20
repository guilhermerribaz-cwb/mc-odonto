export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="flex min-h-screen">
        <section className="hidden w-1/2 flex-col justify-between bg-slate-900 p-12 text-white lg:flex">
          <div>
            <h1 className="text-2xl font-bold">
              MC Odonto
            </h1>

            <p className="mt-2 text-slate-300">
              Gestão inteligente para consultórios odontológicos
            </p>
          </div>

          <div>
            <h2 className="max-w-lg text-4xl font-bold leading-tight">
              Pacientes, agenda e financeiro em um só lugar.
            </h2>

            <p className="mt-6 max-w-md text-lg text-slate-300">
              Tenha uma visão clara da operação e tome decisões com base em
              números reais.
            </p>
          </div>

          <p className="text-sm text-slate-400">
            © 2026 OdontoGestão
          </p>
        </section>

        <section className="flex w-full items-center justify-center p-6 lg:w-1/2">
          <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900">
                Bem-vindo
              </h2>

              <p className="mt-2 text-slate-500">
                Entre para acessar o sistema
              </p>
            </div>

            <form className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  E-mail
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="seuemail@empresa.com"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Senha
                </label>

                <input
                  id="password"
                  type="password"
                  placeholder="Digite sua senha"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-700"
              >
                Entrar
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Primeiro acesso? Solicite seu cadastro ao administrador.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}