import ContentCard from "@/components/contentCard";
import Header from "@/components/header/Header";
import { orixas } from "@/data/orixas";
import { getCardImagePath } from "@/lib/cardImages";

type OrixaItem = (typeof orixas)[number];

export default function OrixasPage() {
  return (
    <div>
      <Header />
      <br />
      <main className="flex min-h-screen flex-col items-center justify-center  gap-5">
        <header className="mb-10 text-center">
          <h1 className="title-card text-2xl font-semibold leading-tight sm:text-3xl">
            Orí: a cabeça como princípio da existência e do destino
          </h1>
        </header>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
        Na tradição iorubá, Orí (Orí) significa cabeça, mas seu significado ultrapassa a dimensão física do corpo. Representa a individualidade de cada pessoa, sua essência espiritual e a ligação com seu destino. É considerado uma das forças mais importantes da existência humana, pois está relacionado às escolhas, à consciência, à personalidade e aos caminhos que cada indivíduo percorre no Ayé, o mundo terreno.

O Orí é individual e acompanha seu possuidor durante toda a existência. Na cosmologia iorubá, sua dimensão espiritual está relacionada à escolha e à constituição do destino antes do nascimento. Por isso, é compreendido como uma divindade pessoal, que não pode ser substituída pelo Òrìṣà de uma pessoa: enquanto o Òrìṣà possui suas próprias atribuições, Orí representa a individualidade e o princípio que orienta a vida daquele ser.

Uma ideia fundamental dessa compreensão é que nenhuma divindade pode favorecer plenamente uma pessoa sem a concordância de seu próprio Orí. Assim, cuidar da cabeça significa também cuidar da própria existência, buscando equilíbrio entre a dimensão física, espiritual e as escolhas realizadas ao longo da vida.
        </p>
        <div className="h-4" />

        <h2 className=" subtitle items-center ">A origem e a constituição do Orí</h2>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justif">
          Em narrativas da tradição iorubá, a criação do Orí está relacionada a Àjàlá, também conhecido como Àjàlá Òrìṣà, responsável por modelar as cabeças destinadas aos seres que viriam ao mundo. Nessa narrativa, a constituição do Orí está ligada à escolha de uma identidade e de um destino antes da chegada ao Ayé.

O Orí acompanha a pessoa desde sua existência no Ọ̀run, o mundo espiritual, até sua manifestação no mundo terreno. Essa relação entre os dois planos é representada pela existência de uma dimensão espiritual e outra física, que não funcionam separadamente: ambas estão conectadas e influenciam a experiência humana.

O destino, nessa perspectiva, não deve ser entendido apenas como algo imutável. Embora exista uma dimensão previamente estabelecida, as escolhas, as atitudes e a maneira como a pessoa conduz sua vida também participam da realização de suas possibilidades.
        </p>
        <h2 className=" subtitle items-center ">As divisões do Orí</h2>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justif">
          Na abordagem apresentada por Odé Kileuy e Vera de Oxaguiã, em *O Candomblé bem explicado*, o Orí possui duas divisões principais: **Orí Odẹ**, a cabeça externa e física, e **Orí Inú**, a cabeça interna e espiritual. Além delas, os autores apresentam Ìpòrí e Orí Apẹ̀rẹ̀ como aspectos relacionados à constituição e à sustentação do Orí.

Essas dimensões não devem ser compreendidas como partes isoladas. Elas formam uma unidade, na qual a existência física e a espiritual estão relacionadas.
        </p>
        <h3 className="menu-link">1. Orí Odẹ (Orí Odẹ) — A cabeça externa</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Orí Odẹ é a dimensão física e visível da cabeça. É a estrutura corporal que abriga o cérebro e os órgãos responsáveis pelos sentidos, como os olhos, os ouvidos, o nariz e a boca. Está relacionada à percepção do mundo, ao pensamento, às sensações e às experiências que o indivíduo vivencia no Ayé.

Na compreensão religiosa apresentada pelos autores, Orí Odẹ é a expressão material do Orí e serve de suporte para que a dimensão espiritual receba os cuidados e as obrigações que lhe são destinadas.

Por ser a parte física e mortal, está sujeita às transformações do corpo e retorna à matéria após a morte. Sua relação com Orí Inú é essencial: os cuidados realizados sobre a cabeça física também possuem significado espiritual.

As três regiões do Orí Odẹ:
Na classificação apresentada no livro, a cabeça física também é compreendida por três regiões:

- Ìwájú: corresponde à testa e à região frontal da cabeça. Simbolicamente, está relacionada àquilo que vem à frente, aos caminhos e ao futuro.
- Ìpàkọ́ (Ipakó): corresponde à nuca, à região posterior da cabeça. É associada ao passado e à ancestralidade.
- Atárí: corresponde à parte superior da cabeça, relacionada à consagração e à ligação com Olódùmarè e com as divindades.

Essas regiões possuem significados simbólicos dentro da abordagem apresentada pelos autores e não devem ser confundidas com uma divisão anatômica ou universal de todas as tradições iorubás.`}
        </p>
        <h3 className="menu-link">2. Orí Inú (Orí Inú) — A cabeça interior</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Orí Inú é a dimensão interna, espiritual e sagrada do indivíduo. Está relacionada à essência pessoal, à consciência, à identidade e ao destino que acompanha cada pessoa desde sua existência no Ọ̀run.

É nessa dimensão que se encontra a individualidade espiritual de cada ser. Por isso, Orí Inú é considerado único: não existem duas pessoas com a mesma constituição espiritual, pois cada uma possui seu próprio caminho, suas particularidades e suas relações com o sagrado.

Enquanto Orí Odẹ representa a cabeça que podemos ver e tocar, Orí Inú corresponde à dimensão que não pode ser percebida fisicamente, mas que se manifesta na maneira como cada pessoa conduz sua existência.

As duas dimensões permanecem conectadas. Dessa forma, o cuidado com a cabeça física também possui importância espiritual, e os rituais dedicados ao Orí buscam fortalecer essa relação.

Na abordagem de Kileuy e Vera de Oxaguiã, Orí Inú está diretamente relacionado ao Borí, cerimônia dedicada ao fortalecimento e à reverência ao Orí.`}{" "}
        </p>
        <h3 className="menu-link">3. Ìpòrí (Iporí) — A essência espiritual individual</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Na classificação apresentada em *O Candomblé bem explicado*, Ìpòrí corresponde ao núcleo central de Orí Inú. É relacionado à matéria sagrada que particulariza a constituição espiritual do indivíduo e estabelece sua ligação com a dimensão divina.

Essa compreensão destaca que cada pessoa possui uma constituição própria, relacionada à sua individualidade e às suas relações com as divindades.

O conceito de Ìpòrí também aparece em estudos sobre a tradição iorubá associado à matéria primordial da qual a cabeça espiritual é constituída. O pesquisador Babatunde Lawal, por exemplo, aborda o elemento *òkè ìpòrí* ao analisar as representações da cabeça na arte iorubá.

Assim, Ìpòrí pode ser compreendido, dentro dessa abordagem, como um aspecto profundo da constituição espiritual do indivíduo, relacionado à sua origem e identidade.`}
       </p>
        <h3 className="menu-link">4. Orí Apẹ̀rẹ̀ (Orí Apẹ̀rẹ̀) — O sustentáculo do Orí</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Na organização apresentada por Kileuy e Vera de Oxaguiã, Orí Apẹ̀rẹ̀ é descrito como o suporte que sustenta e relaciona Orí Odẹ e Orí Inú.

Sua função está associada à sustentação da unidade entre a dimensão física e a espiritual do indivíduo. Dessa maneira, participa da compreensão do Orí como uma estrutura integrada, na qual corpo e essência espiritual não podem ser tratados como realidades completamente separadas.

É importante observar que a expressão Orí Apẹ̀rẹ̀ também recebe outras interpretações em estudos sobre a cosmologia iorubá. Portanto, essa definição deve ser entendida conforme a classificação específica adotada pelos autores.`}
        </p>

                <h3 className="menu-link">O Orí e o destino individual</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Na tradição iorubá, Orí possui uma relação profunda com o destino, pois representa a individualidade espiritual que acompanha a pessoa durante sua existência.

O destino não significa apenas acontecimentos predeterminados, mas também as possibilidades e responsabilidades que envolvem a experiência humana. As escolhas realizadas no Ayé participam da maneira como cada pessoa desenvolve suas potencialidades.

Por isso, o equilíbrio do Orí é tão importante. Uma pessoa pode buscar orientação junto às divindades, realizar seus preceitos e manter sua relação com o sagrado, mas também precisa cuidar de suas próprias atitudes e decisões.

Orí está relacionado à consciência, ao pensamento, à capacidade de discernimento e à maneira como cada indivíduo se posiciona diante da vida.`}
        </p>
                <h3 className="menu-link">O Borí: o cuidado e o fortalecimento do Orí</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`O Borí, cujo nome está relacionado à ideia de alimentar a cabeça, é uma cerimônia de grande importância no Candomblé. É um ritual dedicado ao Orí, realizado com a finalidade de prestar reverência, fortalecer e buscar o equilíbrio da pessoa em sua dimensão física e espiritual.

Na compreensão apresentada por Kileuy e Vera de Oxaguiã, durante o Borí são contempladas as dimensões física e espiritual do Orí, reconhecendo a ligação entre Orí Odẹ e Orí Inú.

O ritual pode envolver o uso de um Igbá Orí, recipiente sagrado relacionado ao culto e aos cuidados dedicados à cabeça. Sua composição, os elementos utilizados e os procedimentos seguem os fundamentos e as orientações de cada casa.

O Borí não deve ser compreendido apenas como uma cerimônia de purificação ou como uma etapa obrigatória e igual para todas as pessoas. É um fundamento religioso que possui significados, procedimentos e indicações próprias, transmitidos dentro da tradição de cada comunidade.`}
        </p>
                <h3 className="menu-link">A importância de cuidar do próprio Orí</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Orí representa a individualidade, a consciência e a relação de cada pessoa com seu destino. Por isso, seu cuidado não se limita aos momentos de ritual: também está relacionado à maneira como conduzimos nossa vida, fazemos nossas escolhas e preservamos nosso equilíbrio.

Na tradição iorubá, honrar o próprio Orí significa reconhecer a importância da própria existência e compreender que cada pessoa possui um caminho particular.

O Orí é a cabeça que nos identifica, a dimensão que nos acompanha e o princípio que orienta nossa caminhada. Antes de buscar compreender os caminhos das divindades, é necessário reconhecer a importância de cuidar da própria cabeça, pois é por meio dela que cada indivíduo se relaciona com o mundo, com sua ancestralidade e com o sagrado.`}
        </p>

        <div className="h-4" />



          <aside className="text-little ">
              Referências e leituras:
              <ul className="list-disc pl-5">
                <li>
                  Lawal,Babatunde - Orí: The Significance of the Head in Yoruba Sculpture.
                </li>
                <li>Ogunnaike,Ayodeji - The Body in Yoruba Religion.</li>
                <li>
                  Lawuyi, Olatunde Bayo - Orí, Ayé and the ontogeny of society.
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
