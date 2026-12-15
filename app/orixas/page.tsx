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
            Os Orixás
          </h1>
        </header>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          Dentro da cosmologia iorubá e do Candomblé, os Orixás não são apenas
          deuses distantes no céu, mas sim a personificação de forças vivas da
          natureza, arquétipos comportamentais e ancestrais divinizados. A
          palavra Òrìṣà deriva da tradição dos povos nagô/iorubá da África
          Ocidental (regiões hoje pertencentes à Nigéria, Benin e Togo). Na
          visão tradicional, os Orixás, alguns foram seres humanos
          extraordinários que viveram na Terra (Aiyé) e estabeleceram um
          controle poderoso sobre certas forças naturais (como o raio, o vento,
          as águas doces e os metais) ou dominaram saberes específicos (como a
          caça, a medicina e a tecelagem). Ao emanarem uma quantidade imensa de
          Àṣẹ (Axé — a energia e força vital que move o universo), eles não
          passaram pela morte comum. Em momentos de transição marcados por
          intensa paixão, bravura ou metamorfose, integraram-se à própria
          natureza, tornando-se ancestrais divinizados. Através do transe de
          possessão nos rituais do Candomblé, o Orixá retorna temporariamente ao
          mundo terreno encarnando em seus descendentes e iniciados (Elégùn ou
          Iawó), para abençoar, orientar e harmonizar a comunidade
        </p>
        <div className="h-4" />

        <h2 className=" subtitle items-center ">As Categorias do Divino:</h2>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justif">
          Na teologia iorubá e nas tradições preservadas no Candomblé, nem toda
          entidade ou força primordial é classificada da mesma forma. Há
          distincões fundamentais entre esses conceitos:{" "}
        </p>
        <h3 className="menu-link">Irunmolé (Irúnmọ̀lẹ̀)</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`O termo Irúnmọ̀lẹ̀ é empregado para designar os seres e as potências que habitam Ọ̀run, o universo espiritual. É uma denominação abrangente, que reúne diferentes divindades, forças e entidades dotadas de características e poderes próprios, concedidos por Olódùmarè.

Na abordagem apresentada por George Maurício, em O Candomblé bem explicado, esse conjunto compreende Òrìṣà, Ẹbọra, Èṣù, Odù, Erês, Babá Egúngún, Ìyámi e outros seres e encantados da natureza. Cada um possui atribuições específicas e participa, à sua maneira, da sustentação e do equilíbrio da existência.

Os Irúnmọ̀lẹ̀ não devem ser entendidos como divindades que desempenham todas a mesma função. Existe entre eles uma organização hierárquica, com diferentes atribuições, relações e posições dentro do universo espiritual.

Juana Elbein dos Santos, em Os Nàgó e a Morte, também aborda a importância dessas potências para a existência. Conforme a passagem citada por Maurício, os Irúnmọ̀lẹ̀ participam da conservação e da realização de tudo aquilo que existe, sendo princípios que orientam e possibilitam a existência.

Dessa forma, Irúnmọ̀lẹ̀ é o termo mais abrangente desta classificação: refere-se ao conjunto de seres e potências espirituais, e não somente aos Òrìṣà conhecidos no culto cotidiano..`}
        </p>
        <h3 className="menu-link">Imolé (Ìmọ̀lẹ̀)</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Ìmọ̀lẹ̀ é uma forma de denominação encontrada na literatura para se referir a seres e potências do universo espiritual iorubá. Em algumas fontes, aparece como uma forma alternativa de grafia ou denominação relacionada a Irúnmọ̀lẹ̀.

Em O Candomblé bem explicado, George Maurício registra que os termos Irúnmọ̀lẹ̀, Irúnmalẹ̀, Ìmọ̀lẹ̀ e Ìmọ̀lẹ̀ (em outras grafias) são utilizados por diferentes autores para designar os moradores de Ọ̀run.

Por isso, é importante compreender que Ìmọ̀lẹ̀ não precisa ser apresentado como um grupo separado dos Irúnmọ̀lẹ̀, nem como uma categoria exclusivamente formada por espíritos de luz. Na referência utilizada, os termos aparecem relacionados ao mesmo universo de seres espirituais.

A diferença, portanto, está principalmente na forma como a denominação é empregada nas fontes. Não há fundamento suficiente, nas referências consultadas, para estabelecer uma etimologia literal de Ìmọ̀lẹ̀ como “luz da terra” ou para definir uma hierarquia fixa na qual todos os Ìmọ̀lẹ̀ seriam subordinados aos Irúnmọ̀lẹ̀.`}{" "}
        </p>
        <h3 className="menu-link">Ebóras (Ẹbọra)</h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Os Ẹbọra aparecem na classificação apresentada por George Maurício como parte do universo dos Irúnmọ̀lẹ̀. São descritos como divindades-filhas, relacionadas ao conjunto de potências espirituais e ao grupo associado ao lado esquerdo.

Nessa abordagem, os Ẹbọra não constituem um conjunto independente de todo o panteão, mas integram uma organização mais ampla de divindades e forças espirituais. Sua posição está relacionada à compreensão dos grupos geradores e das relações entre as divindades mais antigas e aquelas que surgem a partir delas.

É importante observar que essa classificação pertence a uma interpretação específica da cosmologia iorubá apresentada pelo autor. Não se deve afirmar, de maneira geral, que todos os Ẹbọra foram seres humanos que viveram na Terra e se transformaram em Òrìṣà depois da morte. Essa explicação não corresponde ao sentido atribuído aos Ẹbọra na fonte utilizada aqui.

Também é necessário ter cuidado com a expressão “Jijabora”: a referência consultada utiliza a forma Ẹbọra ou ebóras, mas não esclarece a origem nem confirma “Jijabora” como uma denominação equivalente. Por isso, a forma Ẹbọra é a mais segura para esta apresentação.`}
        </p>
        <h3 className="menu-link">
          A divisão dos 400 Irúnmọ̀lẹ̀ da direita e dos 200 da esquerda
        </h3>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {`Uma das formas tradicionais de apresentar a organização dos Irúnmọ̀lẹ̀ é por meio da divisão entre o grupo da direita e o grupo da esquerda. Essa classificação aparece em diferentes estudos sobre a cosmologia iorubá e é explicada por George Maurício em O Candomblé bem explicado.

Os números 400 e 200 não representam necessariamente uma contagem literal e definitiva de todas as divindades existentes. São números de caráter simbólico, utilizados para expressar a amplitude e a organização dessas potências espirituais.`}
        </p>
        <h4 className="menu-link">Os 400 Irúnmọ̀lẹ̀ da direita</h4>
        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {` Na interpretação apresentada por Maurício, esse grupo reúne os Òrìṣà agbá, entendidos como divindades antigas, patriarcais e associadas aos princípios da criação. São relacionados à cor branca, à senioridade, à serenidade e à manutenção da ordem e do equilíbrio.

Esse conjunto é chefiado por Obàtálá, também conhecido como Òrìṣàálá, uma das grandes referências da criação na cosmologia iorubá.

A cor branca, nesse contexto, está relacionada aos princípios funfun, associados à criação, à antiguidade, à calma e à estabilidade. Essas características expressam a posição e as atribuições que o autor associa a esse grupo.`}
        </p>
        <h4 className="menu-link">Os 200 Irúnmọ̀lẹ̀ da esquerda</h4>

        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {` O grupo da esquerda é apresentado por Maurício como aquele que reúne as Ìyáàbás, divindades relacionadas ao poder feminino, à gestação e à capacidade geradora da vida. Odùduwà ocupa uma posição de destaque nessa organização.

Nesse conjunto também estão incluídas as divindades-filhas, denominadas Ẹbọra. A explicação apresentada pelo autor relaciona esse grupo à força geradora e à ligação com a terra, compreendida como ventre que acolhe e possibilita a vida.

A organização descrita também relaciona os dois grupos como expressões de princípios geradores que se complementam. Assim, não se trata apenas de uma divisão numérica, mas de uma maneira de representar diferentes forças e atribuições dentro da cosmologia.`}
        </p>
        <h4 className="menu-link">A presença de Èṣù nos dois grupos</h4>

        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {` Na explicação de Maurício, os números 400 e 200 são acompanhados simbolicamente por mais um, relacionado a Èṣù, considerado o primeiro filho criado. Sua presença é fundamental porque representa o movimento, a comunicação e a circulação do Àṣẹ entre os diferentes grupos.

Èṣù não deve ser compreendido simplesmente como uma divindade pertencente exclusivamente à direita ou à esquerda. Sua atuação está relacionada à comunicação e à dinâmica das relações entre as potências espirituais. `}
        </p>
        <h4 className="menu-link">Compreendendo essa organização</h4>

        <p className="text-content mx-auto max-w-190 whitespace-pre-line text-justify">
          {` A divisão entre Irúnmọ̀lẹ̀ da direita e da esquerda apresenta uma forma de compreender a organização das potências espirituais na cosmologia iorubá. Os grupos são descritos por suas características, atribuições e relações, e não devem ser reduzidos a uma separação absoluta entre o bem e o mal.

É importante lembrar que essas explicações correspondem a uma interpretação registrada na literatura e não representam, obrigatoriamente, o entendimento de todas as comunidades iorubás ou de todas as casas de Candomblé.

Conhecer essas denominações amplia a compreensão do universo espiritual iorubá e permite reconhecer que os Òrìṣà fazem parte de uma organização mais ampla, composta por diferentes seres, forças e princípios relacionados à existência. `}
        </p>
        <div className="h-4" />

        <div className="grid max-w-240 mx-auto grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
          {orixas.map((orixa) => (
            <ContentCard
              key={orixa.slug}
              nome={orixa.nome}
              href={`/orixas/${orixa.slug}`}
              cardImage={getCardImagePath(orixa.slug)}
            />
          ))}

          <aside className="text-little ">
              Referências e leituras:
              <ul className="list-disc pl-5">
                <li>
                  Pierre Verger - Orixás: Deuses Iorubás na África e no Novo
                  Mundo, Notas sobre o Culto aos Orixás e Voduns.
                </li>
                <li>Yeda Pessoa de Castro - Língua e nação de candomblé.</li>
                <li>
                  Juana Elbein dos Santos - Os Nagô e a Morte: Pàde, Àsèsè e o
                  Culto Égun na Bahia.
                </li>
                <li>
                  Odé Kileuy- O candomblé bem explicado: nações Bantu, Iorubá e Fon
                  </li>
              </ul>
            </aside>
        </div>
      </main>
    </div>
  );
}
