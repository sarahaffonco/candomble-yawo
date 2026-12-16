import Header from "@/components/header/Header";

export default function HierarquiaPage() {
  return (
    <div>
      <Header />
      <br />
      <main className="flex min-h-screen flex-col items-center justify-center  gap-5">
        <header className="mb-10 text-center">
          <h1 className="title-card text-2xl font-semibold leading-tight sm:text-3xl">
            Hierarquia em uma casa de Candomblé
          </h1>
        </header>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          A hierarquia no Candomblé organiza a vida religiosa e comunitária do
          terreiro. Ela estabelece responsabilidades, funções e posições de
          acordo com o tempo de iniciação, os conhecimentos adquiridos, os
          cargos recebidos e os fundamentos de cada casa. Um princípio muito
          presente nessa organização é que o conhecimento precisa ser aprendido,
          vivenciado e, com o tempo, compreendido. Por isso, a hierarquia não
          representa apenas uma posição de autoridade: ela também envolve
          experiência, compromisso, responsabilidade e respeito à trajetória de
          cada pessoa. A antiguidade tem grande importância, mas não é o único
          critério. Os cargos, as funções e a forma de organização podem variar
          entre as nações, linhagens e casas. No Candomblé Ketu, por exemplo,
          existem funções específicas para os iniciados, os Ogãs e as Equedes,
          cada qual com responsabilidades fundamentais para o funcionamento do
          terreiro.
        </p>
        <div className="h-4" />

        <h2 className=" subtitle items-center ">
          Organização da hierarquia e principais posições
        </h2>
        <h3 className="menu-link">Abiã (Abíyàn)</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`É a pessoa que frequenta e participa da comunidade religiosa, mas ainda não passou pela iniciação de feitura no Candomblé. Durante esse período, aprende os costumes da casa, os comportamentos, as saudações e os primeiros conhecimentos sobre a religião.

O abiã começa a construir sua relação com o terreiro e com seu Òrìṣà, preparando-se para uma possível iniciação, conforme sua trajetória e orientação religiosa.`}
        </p>
        <h3 className="menu-link">Iaô (Ìyàwó)</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`É a pessoa que passou pelo processo de iniciação e foi consagrada ao seu Òrìṣà. O período de iaô corresponde aos primeiros anos de aprendizado e amadurecimento religioso.

Durante essa etapa, o iniciado aprende os fundamentos, os preceitos, as cantigas, as obrigações e as responsabilidades da vida no terreiro. É um período de formação que exige disciplina, respeito e acompanhamento dos mais velhos.`}{" "}
        </p>
        <h3 className="menu-link">Ebômi (Ẹ̀gbọ́n mi)</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`É a pessoa que completou a obrigação de sete anos e alcançou uma nova etapa de senioridade dentro da religião. A palavra está relacionada à ideia de irmão ou irmã mais velho(a).

A ebômi possui maior experiência e pode assumir responsabilidades importantes na formação dos mais novos, na organização das atividades e na transmissão dos conhecimentos da casa. Nem toda ebômi necessariamente se torna sacerdotisa ou sacerdote: isso depende de sua trajetória, de sua vocação e dos fundamentos religiosos`}
        </p>
        <h3 className="menu-link">Babalorixá e Iyalorixá</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`São os sacerdotes e sacerdotisas responsáveis pela direção espiritual, religiosa e administrativa de uma casa de Candomblé.

O babalorixá é o pai de santo, enquanto a iyalorixá é a mãe de santo. Cabe a eles preservar os fundamentos da comunidade, orientar os iniciados, conduzir as cerimônias e transmitir os conhecimentos da tradição.

A liderança envolve não apenas autoridade, mas também responsabilidade pela continuidade do Àṣẹ e pela formação das próximas gerações.`}
        </p>

        <h3 className="menu-link">Os cargos de Ogã</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Os Ogãs são homens que recebem uma função religiosa específica dentro do terreiro e que, nas tradições em que esse cargo é assim estabelecido, não entram em transe com o Òrìṣà. São escolhidos e confirmados conforme os fundamentos da casa e possuem responsabilidades fundamentais para a realização dos rituais.

O trabalho dos Ogãs vai muito além de tocar os atabaques: envolve o cuidado com os instrumentos, os espaços sagrados, a organização das cerimônias e a preservação dos fundamentos religiosos.

Entre os principais cargos encontrados em casas de tradição Ketu estão:`}
        </p>
        <ul className="mx-auto w-full max-w-190 space-y-4">
          <li>
            <h4 className="mb-1 text-left font-semibold">Alabê (Alágbè)</h4>
            <p className="text-content whitespace-pre-line text-justify">
              É o responsável pela música ritual e pela condução dos atabaques.
              Conhece os ritmos, as cantigas e os toques dedicados aos
              diferentes Òrìṣà. Também pode orientar outros Ogãs e cuidar da
              conservação dos instrumentos. Sua atuação é essencial durante as
              cerimônias, pois a música possui papel fundamental na comunicação
              e na expressão ritual do Candomblé.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Axogum (Àsògún)</h4>
            <p className="text-content whitespace-pre-line text-justify">
              É o Ogã responsável pelas atividades relacionadas aos sacrifícios
              rituais de animais, realizados conforme os fundamentos e as
              determinações religiosas da casa. É uma função de grande
              responsabilidade, que exige conhecimento específico, preparo e
              orientação dos sacerdotes. O Axogum participa de momentos
              importantes das obrigações e deve conhecer os procedimentos
              próprios de sua tradição.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Pejigã (Pẹ̀jìgàn)</h4>
            <p className="text-content whitespace-pre-line text-justify">
              É o responsável pelo cuidado e pela organização do peji, espaço
              sagrado onde ficam os objetos e assentamentos relacionados ao
              culto dos Òrìṣà. Sua função envolve zelar pelo ambiente, preservar
              os objetos sagrados e auxiliar na organização das atividades
              relacionadas a esse espaço, sempre respeitando as orientações da
              liderança religiosa.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Oju obá</h4>
            <p className="text-content whitespace-pre-line text-justify">
              “os olhos do rei” Designa o responsável por monitorar assuntos
              importantes da comunidade.Atua também como uma conselheiro pessoal
              do Babálorisá nas questões internas dentro do Terreiro
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Ogã de sala</h4>
            <p className="text-content whitespace-pre-line text-justify">
              auxilia na organização do barracão e no andamento das cerimônias
              públicas.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Balogum</h4>
            <p className="text-content whitespace-pre-line text-justify">
              cargo relacionado à tradição e ao culto de Ògún, com atribuições
              próprias de determinadas casas.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Ogãs auxiliares</h4>
            <p className="text-content whitespace-pre-line text-justify">
              colaboram com os responsáveis pelos diferentes setores e
              atividades do terreiro.
            </p>
          </li>
        </ul>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Os títulos e as atribuições podem mudar conforme a linhagem e os fundamentos de cada casa. Nem todo terreiro possui todos esses cargos, e uma mesma denominação pode apresentar responsabilidades diferentes em comunidades distinta`}
        </p>
        <h3 className="menu-link">Os cargos de Equede (Ẹ̀kẹ́jì)</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`As Equedes são mulheres escolhidas pelo Òrìṣà e confirmadas para exercer funções de cuidado e assistência durante as manifestações das divindades. Assim como os Ogãs, não entram em transe com o Òrìṣà nos fundamentos em que esse cargo é estabelecido.

Sua presença é indispensável durante as cerimônias, pois são responsáveis por acompanhar e cuidar das divindades manifestadas, oferecendo assistência e garantindo que tudo aconteça com respeito e organização.Entre suas atribuições estão:`}
        </p>
        <ul className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          <li> Acompanhar o Òrìṣà durante sua manifestação.</li>
          <li>
            {" "}
            Auxiliar na preparação, vestimenta e organização das roupas e dos
            adornos.
          </li>
          <li>
            {" "}
            Cuidar para que a divindade esteja confortável e segura durante as
            cerimônias.
          </li>
          <li>
            {" "}
            Acompanhar seus movimentos no barracão e prestar assistência quando
            necessário.
          </li>
          <li>
            {" "}
            Auxiliar nos cuidados relacionados aos objetos e elementos
            utilizados nos rituais, conforme a função recebida{" "}
          </li>
          <li>
            {" "}
            Colaborar com a organização das festas e das obrigações da
            casa.{" "}
          </li>
        </ul>
        <h4 className="mb-1 text-left font-semibold">Algumas funções e denominações relacionadas às Equedes</h4>
        <ul className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          <li> Equede de Òrìṣà: dedica-se especialmente aos cuidados com a divindade para a qual foi designada, acompanhando suas manifestações e necessidades.</li>
            <li> {" "} Equede de sala: auxilia na organização do barracão, acompanha as cerimônias e presta assistência durante as festas públicas.</li>
            <li> {" "} Equede com funções específicas: algumas casas possuem designações próprias para mulheres responsáveis por determinados cuidados, objetos, espaços ou atividades rituais.</li>
        </ul>

                <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`É importante compreender que nem todas as casas utilizam essas mesmas denominações ou distribuem as funções da mesma maneira. A função de uma Equede é definida pelo cargo recebido e pelos fundamentos de sua comunidade.`}
        </p>


        <h3 className="menu-link">Outros cargos e responsabilidades dentro do terreiro</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Além dos cargos de Ogãs e Equedes, existem outras funções que colaboram diretamente para o funcionamento da casa:`}
        </p>

                <ul className="mx-auto w-full max-w-190 space-y-4">
          <li>
            <h4 className="mb-1 text-left font-semibold">Iaquequerê (Ìyákẹ́kẹ́rẹ́)/ Babá-quequerê:</h4>
            <p className="text-content whitespace-pre-line text-justify">
               conhecida como mãe/pai-pequeno, auxilia diretamente ao Sacerdote na orientação dos filhos e na organização da comunidade.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Iabassê (Ìyágbàsẹ̀)</h4>
            <p className="text-content whitespace-pre-line text-justify">
              responsável pela cozinha ritual, pelo preparo das comidas sagradas e pelas atividades relacionadas à alimentação dos Òrìṣà.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Agibonã (Ìyágbóná):</h4>
            <p className="text-content whitespace-pre-line text-justify">
              também conhecida como mãe-criadeira em algumas casas, acompanha e cuida dos iniciados durante o período de recolhimento e formação ritual.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Iamorô (Ìyámọ̀rọ̀):</h4>
            <p className="text-content whitespace-pre-line text-justify">
              possui atribuições relacionadas aos rituais dedicados a Èṣù, como Ipadê, tambèm em outros cultos especificos dos ancestrais.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Ialaxé (Ìyáláṣẹ):</h4>
            <p className="text-content whitespace-pre-line text-justify">
              cargo relacionado ao cuidado e à preservação do Àṣẹ e dos fundamentos da casa, com atribuições que variam entre as tradições.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Iyá/Babá egbé</h4>
            <p className="text-content whitespace-pre-line text-justify">
              segunda pessoa dentro do Axé, considerada a "mãe da
comunidade", responsável pela parte social,coordena o bom andamento da casa de candomblé, zelando pela ordem e
organização geral.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Iyá morô</h4>
            <p className="text-content whitespace-pre-line text-justify">
              responde pelo Ipadê de Exu.
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Iyá/Babà efum</h4>
            <p className="text-content whitespace-pre-line text-justify">
              faz a pintura litúrgica dos iaôs.
Iyá maiê – cuida das coisas mais secretas que
            </p>
          </li>
          <li>
            <h4 className="mb-1 text-left font-semibold">Iyá Dagã </h4>
            <p className="text-content whitespace-pre-line text-justify">
              ligado diretamente ao auxílio da Iamorô e à condução dos rituais
            </p>
          </li>
        </ul>

        <h3 className="menu-link">
          Hierarquia: respeito, aprendizado e responsabilidade
        </h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`A hierarquia no Candomblé não deve ser compreendida apenas como uma escala de poder. Ela organiza a convivência, estabelece responsabilidades e garante que os conhecimentos sejam transmitidos de maneira cuidadosa, respeitando o tempo e a experiência de cada pessoa.

O tempo de iniciação possui grande importância, mas o cargo também envolve compromisso, preparo e confiança. Ser mais antigo não significa estar dispensado das tarefas da comunidade, assim como ocupar uma função de destaque não significa deixar de aprender.

Cada pessoa possui seu lugar e sua responsabilidade dentro do terreiro. Os abiãs aprendem, os iaôs aprofundam seus conhecimentos, os ebômis assumem novas responsabilidades e os Ogãs e as Equedes desempenham funções essenciais à vida ritual.

A hierarquia também garante a continuidade da tradição: quem aprende hoje poderá ensinar amanhã. Por isso, o respeito aos mais velhos, aos cargos e aos fundamentos é parte essencial da vida em comunidade.

No Candomblé, o conhecimento não se limita ao que é ensinado verbalmente. Ele é construído pela convivência, pela observação, pela participação e pela experiência. Cada etapa possui seu tempo, e respeitar esse tempo é também respeitar a própria tradição.`}
        </p>

        <div className="h-4" />

        <aside className="text-little ">
          Referências e leituras:
          <ul className="list-disc pl-5">
            <li>
              Carneiro,Edison - Candomblés da Bahia.
            </li>
            <li>Silva,Vagner - Candomblé e Umbanda: caminhos da devoção brasileira..</li>
            <li>
              Araùjo, Càtia C"andido da Silva -Nesse sentido, a ideia de indivíduo como entidade.
            </li>
            <li>
              Odé Kileuy- O candomblé bem explicado: nações Bantu, Iorubá e Fon
            </li>
          </ul>
        </aside>
      </main>
    </div>
  );
}
