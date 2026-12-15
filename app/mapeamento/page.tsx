import Header from "@/components/header/Header";

import MapaCasas from "@/components/mapaCasas";
import { casas } from "@/data/casas";

const municipios = [
  "Santo André",
  "São Bernardo do Campo",
  "São Caetano do Sul",
  "Diadema",
  "Mauá",
  "Ribeirão Pires",
  "Rio Grande da Serra",
];

export default function MapeamentoPage() {
  return (
    <>
      <Header />

      <main className="flex min-h-screen flex-col items-center justify-center  gap-5">

        <section className="max-w-5xl mx-auto text-center mb-10">

          <div className="h-4"/>

          <h1 className=" title-card mb-3 max-w-260 text-center text-sm font-semibold leading-tight">
            Mapeamento das Casas
          </h1>

          <p className=" text-content mx-auto max-w-190 whitespace-pre-line text-justify ">
            Este espaço busca registrar e valorizar as comunidades de Candomblé presentes
            no ABCDMR, contribuindo para a preservação da memória e da história dessas comunidades.
          </p>

        </section>

        <section className="max-w-6xl mx-auto">

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">

            <div className="bg-white rounded-xl p-4 text-center">
              <p className="text-2xl font-bold">
                {casas.length}
              </p>
              <p>Casas cadastradas</p>
            </div>

            <div className="bg-white rounded-xl p-4 text-center">
              <p className="text-2xl font-bold">
                {municipios.length}
              </p>
              <p>Municípios abrangidos</p>
            </div>

            <div className="bg-white rounded-xl p-4 text-center col-span-2 md:col-span-1">
              <p className="text-2xl font-bold">
                {casas.filter(
                  (casa) => casa.enderecoPublico
                ).length}
              </p>
              <p>Localizações públicas</p>
            </div>

          </div>

          <div className="h-4"/>


          <MapaCasas casas={casas} />

           <aside className="text-little ">
             <p>Endereços públicos retirados do Google Maps</p>
           </aside>

        </section>

      </main>
    </>
  );
}

