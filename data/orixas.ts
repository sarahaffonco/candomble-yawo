export interface QualidadeOrixa {
  nome: string;
  caracteristicas: string;
  historia: string;
  cores: string;
  ligacao: string;
}

export interface Orixa {
  slug: string;
  imagem: string;
  nome: string;
  descricao: string;
  dominio: string;
  caracteristicaOrixa: string;
  cor: string;
  semana: string;
  caracteristicasFilhos: string;
  qualidades: QualidadeOrixa[];
}

export const orixas: Orixa[] = [
  {
    slug: "esu",
    imagem: "/images/orixas/Esu.png",
    nome: "Esu",
    descricao: `Èṣù (Exu) é o orixá da comunicação, do movimento, da paciência e da ordem cósmica. É o mensageiro divino que faz a ponte inquebrável entre o mundo dos humanos (Aiyé) e o dos deuses (Orun). Injustamente e erroneamente associado a figuras demoníacas pelo sincretismo religioso colonizador, Exu é, na verdade, o princípio da vida, da fertilidade e do dinamismo. Sem Exu, nada existe e nada se move. Ele é o senhor do Àṣẹ (axé) e, por determinação suprema, é o primeiro a ser reverenciado e alimentado em qualquer cerimônia.

    Uma particularidade se dá ao Bára “morador do corpo” (ungbà ará) ou “rei do corpo” (obá ará). É aquele que proporciona a força, os movimentos, que rege os órgãos internos e imprime e introjeta a energia no nosso organismo. Representa a carapaça protetora que produz dinamismo e propulsiona e permite que a pessoa evolua,sendo também quem faz a intercomunicação do homem com o seu orixá.`,

    dominio: `As encruzilhadas, as portas, os mercados, as estradas, as trocas comerciais, a comunicação, a fertilidade (o falo), as feiras e o princípio de tudo o que se move, se transforma e gera vida.`,

    caracteristicaOrixa: `Astuto, inteligente, imprevisível, carismático e provocador. Ele é o fiscalizador das ações humanas e divinas. Seu principal símbolo é o Ogó, um bastão esculpido em madeira ornado com cabaças, que representa o poder fálico, a fertilidade e a capacidade de se transportar pelo espaço. Veste-se com búzios e palha, e sua oferenda principal é o Padê. Nos cultos tradicionais, ele detém o poder de criar confusão (quando negligenciado) ou trazer a solução, a ordem e a prosperidade (quando devidamente cultuado e respeitado).`,

    cor: `Preto e vermelho, ou barro vermelho (terracota). Em algumas tradições, o preto e o branco.`,

    semana: `Segunda-feira.`,

    caracteristicasFilhos: `Os filhos de Exu (Exussi) são extremamente carismáticos, comunicativos, persuasivos e alegres. Possuem uma inteligência rápida, sagaz e são excelentes negociadores, com grande facilidade para o comércio, para o debate e para resolver problemas intrincados. São pessoas intensas, que amam os prazeres da vida, não guardam papas na língua e podem ser geniosos, imprevisíveis ou vingativos se forem enganados. Como seu pai orixá, são donos de uma energia inesgotável, não suportam a monotonia e estão sempre em movimento físico ou intelectual.`,

    qualidades: [
      {
        nome: "Èṣù Yangí",
        caracteristicas: "O primeiro de todos os Exus, o ancestral primordial. Representa o Exu original, a base da criação do universo e o grande multiplicador do Axé.",
        historia: "Na mitologia, Yangí é a própria laterita vermelha (pedra porosa). Conta o itan que ele foi cortado em centenas de pedaços por Orunmilá, originando todos os outros Exus (os 200 do lado direito e 200 do lado esquerdo) que se espalharam para manter o equilíbrio do mundo.",
        cores: "Vermelho terra, marrom avermelhado e preto.",
        ligacao: "Orunmilá e Oxalá."
      },
      {
        nome: "Èṣù Bárà (Elegbara)",
        caracteristicas: "É o Exu do corpo, do movimento individual e da vitalidade. Elegbara significa literalmente 'O Senhor da Força'.",
        historia: "É o Exu pessoal que habita o corpo de cada indivíduo desde o nascimento, dando-lhe vida, força motriz e mobilidade. É ele quem caminha ao lado da pessoa, protegendo-a nas encruzilhadas da vida e abrindo os caminhos para o trabalho e o sustento diário.",
        cores: "Vermelho e preto vivo.",
        ligacao: "Ogum."
      },
      {
        nome: "Èṣù Òdàrà",
        caracteristicas: "O Exu da transformação positiva, da beleza, da felicidade, da harmonia e da estética. É considerado um Exu pacífico, próspero e provedor de fartura.",
        historia: "Representa a ordem após o caos. É a ele que se pede que os caminhos sejam limpos, favoráveis e belos. No mito, Odará é quem propicia a colheita farta, o bom destino e o desfecho feliz de qualquer ebó, trazendo encanto e a magia para o Aiyé.",
        cores: "Branco, preto e vermelho.",
        ligacao: "Oxalá e Oxum."
      },
      {
        nome: "Èṣù Ẹlẹ́bọ (Elebó)",
        caracteristicas: "O Senhor das Oferendas (Ebós). É o mensageiro estrito, o carteiro divino que leva os pedidos, despachos e sacrifícios do Aiyé (terra) para o Orun (céu).",
        historia: "Nenhum ritual chega aos outros Orixás sem passar pelas mãos de Elebó. Ele atua como o inspetor que verifica se os rituais foram feitos corretamente, garantindo que o sacrifício seja aceito por Olodumare e pelos Orixás, e que a bênção retorn parao devoto.",
        cores: "Vermelho escuro, preto e tons terrosos.",
        ligacao: "Todos os Orixás, pois atua como o mensageiro e fiscal universal."
      },
      {
        nome: "Èṣù L'ọ̀nán (Lonan)",
        caracteristicas: "O Senhor dos Caminhos e das Portas (Onan significa caminho). É o guardião absoluto das vias, aquele que permite ou impede a passagem de qualquer força.",
        historia: "Vive nas estradas, nas ruas e nas porteiras (como a porteira do próprio terreiro). É ele quem patrulha as fronteiras entre o mundo físico e o espiritual, abrindo os caminhos para a prosperidade e fechando as portas para afastar as energias neativa, doenças e inimigos.",
        cores: "Preto absoluto e vermelho escuro.",
        ligacao: "Ogum, Oxóssi e Obaluaê/Omolu."
      },
      {
        nome: "Èṣù Iná",
        caracteristicas: "O Exu do Fogo. Dinâmico, expansivo, quente, perigoso e purificador. Representa a centelha inicial, o calor que gera a vida e consome o que está velho.",
        historia: "Nas lendas cósmicas, Iná é quem traz a faísca da criação e domina o princípio do fogo antes mesmo da existência humana. É o responsável por acender a comunicação, sendo frequentemente invocado no início dos rituais para esquentar o ambiente, trazer eneria via e o Axé transformador.",
        cores: "Vermelho fogo, laranja e preto.",
        ligacao: "Xangô e Iansã (Oyá)."
      },
      {
        nome: "Èṣù Alê",
        caracteristicas: "Associado às ruas, aos grandes movimentos e às transformações intensas. Representa a força dinâmica que atua nos espaços de circulação e nos acontecimentos que podem alterar o curso da vida.",
        historia: "Em O Candomblé bem explicado, Alê é apresentado como o 'senhor das ruas', relacionado aos grandes movimentos e às catástrofes. Sua atuação está associada à dinâmica dos caminhos e às forças que provocam mudanças profundas. A obra identifica essa denominação como pertencente à nação Efon, aspecto que deve ser considerado ao estudar suas relações com o Candomblé Ketu.",
        cores: "Não há cores específicas atribuídas a Èṣù Alê na referência consultada. As cores gerais de Èṣù não devem ser tomadas automaticamente como cores exclusivas dessa denominação.",
        ligacao: "Não há ligação específica com outro Òrìṣà indicada na referência consultada."
      },
      {
        nome: "Èṣù Aquessã",
        caracteristicas: "Associado ao jogo de búzios, à comunicação oracular e à relação com os conhecimentos transmitidos por Ifá. É apresentado como auxiliar do Bàrà do sacerdote.",
        historia: "Aquessã, também registrado como Akesan, é descrito como o senhor do jogo de búzios. Sua atribuição está relacionada ao universo da consulta oracular e à comunicação com os conhecimentos de Ifá. Na obra consultada, também aparece como auxiliar do Bàrà do sacerdote, participando simbolicamente dessa relação entre o ser humano e os caminhos revelados pelo oráculo.",
        cores: "Não há cores específicas atribuídas a Èṣù Aquessã na referência consultada.",
        ligacao: "Òrúnmìlà e Ifá."
      },
      {
        nome: "Èṣù Ojixebó",
        caracteristicas: "Mensageiro e transportador das oferendas. Representa a comunicação entre o Àiyé e o Ọ̀run e o movimento necessário para que os pedidos e as oferendas sejam encaminhados.",
        historia: "Ojixebó, grafado na obra como Òjíṣẹ́ Ebó, é apresentado como o mensageiro encarregado de levar os sacrifícios rituais e os pedidos ao Ọ̀run. Sua função está relacionada ao transporte e à comunicação entre os mundos, permitindo que as oferendas cumpram seu percurso dentro da cosmologia iorubá.",
        cores: "Não há cores específicas atribuídas a Èṣù Ojixebó na referência consultada.",
        ligacao: "Relaciona-se à comunicação entre o Àiyé e o Ọ̀run e ao encaminhamento das oferendas. A referência não indica ligação exclusiva com outro Òrìṣà."
      },
      {
        nome: "Èṣù Eleru",
        caracteristicas: "Associado ao carrego ritual e ao transporte daquilo que precisa ser encaminhado para longe. Representa o movimento de retirada e condução dos elementos relacionados às obrigações.",
        historia: "Eleru, também grafado como Elèrù, é descrito como o Exu do carrego. Sua função está relacionada a levar para longe os males e as cargas que dificultam os caminhos das pessoas. Na obra consultada, também aparece ligado a Babá Egum, indicando uma relação com o universo dos ancestrais e com determinadas responsabilidades rituais.",
        cores: "Não há cores específicas atribuídas a Èṣù Eleru na referência consultada.",
        ligacao: "Babá Egum."
      },
      {
        nome: "Èṣù Elebara",
        caracteristicas: "Associado ao poder, à transformação e ao movimento. Representa a força capaz de modificar situações, movimentar os caminhos e possibilitar mudanças.",
        historia: "Elebara, também grafado como Elégbára, é apresentado como o senhor do poder e o Exu da transformação. Sua atuação está relacionada à força que movimenta e modifica a realidade. A obra também o descreve como administrador das longas estradas e companheiro de Ògún, destacando sua relação com os caminhos e com as forças que permitem a transformação.",
        cores: "Não há cores específicas atribuídas a Èṣù Elebara na referência consultada.",
        ligacao: "Ògún e Yemọjá."
      },
      {
        nome: "Èṣù Ocotô",
        caracteristicas: "Associado à evolução, à multiplicação e ao aprimoramento. Representa o desenvolvimento contínuo, a expansão e a capacidade de transformação dos seres.",
        historia: "Ocotô, também grafado como Okoto, é apresentado como o senhor da evolução. Sua representação está relacionada ao caracol, cuja forma espiralada pode ser compreendida como imagem de crescimento e desenvolvimento. É descrito como aquele que possibilita a multiplicação e o aprimoramento do ser humano, estando relacionado aos conhecimentos de Òrúnmìlà.",
        cores: "Não há cores específicas atribuídas a Èṣù Ocotô na referência consultada.",
        ligacao: "Òrúnmìlà."
      }

    ]
  },
  {
    slug: "ogum",
    imagem: "/images/orixas/Ogum.png",
    nome: " Ogum ",
    descricao: `Ogum é o orixá do ferro, da guerra, do fogo e da tecnologia. É o grande ferreiro divino, o desbravador que forja as ferramentas tanto para a batalha quanto para a agricultura, sendo a força que impulsiona o progresso civilizatório. Respeitado como o patrono de todos aqueles que trabalham com metais, ele é o arquétipo do trabalhador incansável, do guerreiro valente e do líder que abre os caminhos no meio das dificuldades.

    Ogum pode ser chamado de um orixá plural, pois também está inserido na produção
de alimentos, sendo um dos pioneiros na agricultura, com Oxaguiã e o orixá Ocô, e também
na vida na mata, com Oxóssi. Por sua maleabilidade e pelas possibilidades que deu ao
homem, ao criar as ferramentas, tornou-se um desbravador na grande produção dos
alimentos, na caça e na pesca.`,

    dominio: `As estradas, as ferrovias, a tecnologia, a metalurgia, o meio das matas fechadas (onde desbrava as trilhas), as portas e os campos de batalha.`,

    caracteristicaOrixa: `Impetuoso, implacável, corajoso e obstinado. É um orixá que não tolera a preguiça e a estagnação. Veste-se tradicionalmente com o Mariô (folhas de palmeira desfiadas, que o protegem e ocultam seus mistérios) e empunha ferramentas de ferro, sendo a espada (Idà) a sua principal arma. Segundo os itans, Ogum é o único capaz de abrir o caminho para que os outros Orixás possam passar e cumprir suas missões no mundo.`,

    cor: `Azul escuro (marinho), verde escuro e vermelho. Em algumas tradições, usa apenas o azulão e o verde.`,

    semana: `Terça-feira.`,

    caracteristicasFilhos: `Os filhos de Ogum (ogunssi) são pessoas extremamente ativas, práticas, diretas e batalhadoras. Possuem enorme energia física e mental, não suportando ficar parados ou presos à rotina. São francos, muitas vezes ao ponto da rudeza, pois detestam falsidade e rodeios. Donos de um temperamento explosivo e impaciente, irritam-se com facilidade, mas não costumam guardar rancor após a tempestade passar. São líderes natos, protetores leais dos seus amigos e parceiros, e enfrentam qualquer obstáculo de frente, sem medo das consequências.`,

    qualidades: [
      {
        nome: "Ògún Alagbedé (Alagbedé)",
        caracteristicas: "É o Ogum ferreiro, o mestre da bigorna, aquele que forja o ferro e cria as ferramentas de todos os orixás e humanos.",
        historia: "Diferente das qualidades voltadas puramente à guerra, Alagbedé é o trabalhador incansável que domina a tecnologia. Nos itans, é o marido de Iemanjá Ogunté, e trabalha na beira das águas, batendo o ferro quente até moldar o progresso.",
        cores: "Azul marinho e verde escuro.",
        ligacao: "Iemanjá (Ogunté)."
      },
      {
        nome: "Ògún Meje (Mejeje)",
        caracteristicas: "O guerreiro maduro e implacável, cujo nome significa 'O Ogum das Sete Partes' (ou sete caminhos/sete cidades). É a face mais cruel e rigorosa de Ogum na guerra.",
        historia: "É o Ogum que domina as sete aldeias e os sete caminhos, patrulhando todas as direções. Possui uma ligação forte com os espíritos e a magia de defesa, sendo invocado para quebrar feitiços e destruir grandes demandas.",
        cores: "Verde escuro e muito azul, às vezes mesclado com vermelho.",
        ligacao: "Exu e Iansã."
      },
      {
        nome: "Ògún Onírá",
        caracteristicas: "Uma qualidade mais ligada às águas doces e à fertilidade do que apenas ao ferro. É um Ogum rei, guerreiro elegante e estrategista.",
        historia: "Governava a cidade de Ira. Nos itans, mantém um relacionamento profundo com Oya Onira e com Oxum, caminhando pelas margens dos rios e dividindo o domínio das águas mansas que encontram as trilhas de terra.",
        cores: "Verde claro, azul-celeste e, em alguns casos, detalhes em ouro.",
        ligacao: "Oya Onira e Oxum."
      },
      {
        nome: "Ògún Já",
        caracteristicas: "Um Ogum extremamente feroz, rápido e solitário. Seu nome pode ser traduzido como 'cachorro feroz', indicando sua natureza instintiva e caçadora.",
        historia: "É o guerreiro que se alimenta dos cães sagrados e vive embrenhado nas matas escuras. Apesar de sua ferocidade indomável, é profundamente fiel às sentenças de Oxalá e o defende com fúria.",
        cores: "Azul escuro, verde e muito vermelho fechado.",
        ligacao: "Oxalá (Oxalufã) e Oxóssi."
      },
      {
        nome: "Ògún Akoro (Akoro)",
        caracteristicas: "É a face mais jovem, vaidosa e impetuosa de Ogum. Aquele que usa o 'Akoro' (uma espécie de diadema ou coroa que simboliza sua realeza na guerra e na caça).",
        historia: "Irmão caçula de Oxóssi nos mitos, ele abandona a vida na corte de sua cidade para se embrenhar nas matas profundas, aprendendo a caçar e a sobreviver. É ágil, veloz e um caçador exímio, dividindo o território das florestas.",
        cores: "Azul escuro, verde escuro e prateado.",
        ligacao: "Oxóssi."
      },
      {
        nome: "Ògún Wárí",
        caracteristicas: "O Ogum da estratégia, do pensamento frio antes do ataque. É um guerreiro mais calmo, analítico e maduro, que vence pela inteligência e não apenas pela força bruta.",
        historia: "É considerado um dos poucos caminhos pacíficos de Ogum. Ao invés de carregar armas de destruição em massa, ele governa o progresso e o intelecto, trazendo a organização e a estrutura para o caos. Ouve muito a sabedoria dos mais velhos.",
        cores: "Azul muito claro, verde água e branco.",
        ligacao: "Oxum e Oxalá."
      }
    ]
  },
  {
    slug: "oxossi",
    imagem: "/images/orixas/Oxossi.png",
    nome: " Oxossi ",
    descricao: `Òṣóòṣì (Oxóssi) é o orixá da caça, das matas, da fartura e do sustento. Reverenciado como o grande Rei de Ketu (Alaketu), ele é a divindade provedora, aquele que garante o alimento e a sobrevivência de sua comunidade. Conhecido pelo título de "Otokan Soso" (O caçador de uma flecha só), ele representa a precisão, o foco absoluto e a inteligência astuta que nunca erra o alvo.É
orixá que ama o ar livre, não aceita cerceamento e nem imposição de limites, gosta do
movimento, tal como Exu, seu irmão.
Por ser um orixá de amplo leque de ligações com diversas divindades, o permite fazer parte do dia-a-dia do homem, permitindo a sua conexão através de alguns simbolos, sendo o oguê (ogè), chifres de touro que, friccionados um contra o outro, produzem um som poderoso, que se transforma numa onda de comunicação com este orixá; o eruquerê (ìrukerè), também conhecido como “espanta-mosca”, um símbolo de poder real, na África. Objeto considerado portador
de poderes mágicos, é muito utilizado pelos caçadores, com o intuito de administrar os
seres que habitam e protegem as floresta e o ofá (ou damatá), o arco-e-flecha, de quem é o único dignitário, pois seu uso é recorrente somente entre os odés.`,

    dominio: `As florestas, o interior das matas virgens, a fauna, a flora, a caça, a fartura, o conhecimento empírico e a busca pela provisão e abundância.`,

    caracteristicaOrixa: `É um Orixá ágil, elegante, astuto e extremamente observador. Silencioso, ele aguarda o momento certo para agir, representando a paciência e a estratégia. Suas principais ferramentas são o Ofá (arco e flecha forjados em ferro ou latão) e o Irukerê (um espanta-moscas feito de rabo de cavalo, símbolo de sua realeza e de seu poder sobre os espíritos da floresta). Possui forte ligação com as folhas sagradas de Ossain e a abertura de caminhos de Ogum.`,

    cor: `Azul-turquesa, verde claro e prateado (na tradição Nagô-Ketu, a cor principal é o azul-celeste ou turquesa).`,

    semana: `Quinta-feira.`,

    caracteristicasFilhos: `Os filhos de Oxóssi (odessi) são observadores, estrategistas e costumam falar pouco. Têm a mente rápida, calculam seus movimentos e não agem por impulso. Prezam imensamente pela própria liberdade e são avessos a qualquer tipo de prisão ou ciúme doentio, o que os torna arredios em relacionamentos muito sufocantes. São hospitaleiros, não suportam ver alguém passar necessidade, amam a natureza e as artes, mas mudam de humor com facilidade, alternando momentos de grande extroversão com uma necessidade absoluta de isolamento.`,

    qualidades: [
      {
        nome: "Odé Ibualama (ou Iboalama)",
        caracteristicas: "É um caçador mais velho, sério, maduro e que carrega grande sabedoria e mistério. Vive no fundo das águas e pântanos nas florestas.",
        historia: "Nos itans, é o caçador que encontrou Omolu e o cobriu com palhas para esconder suas chagas, sendo muitas vezes apontado como o verdadeiro pai de Logun Edé. Além do arco, usa um chicote sagrado (o bilala) de três pontas, com o qual afasta espíritos e feitiços.",
        cores: "Azul-celeste, palha-da-costa, couro e muito branco.",
        ligacao: "Omolu/Obaluaê e Oxum."
      },
      {
        nome: "Odé Erinlé (ou Inlè)",
        caracteristicas: "Jovem, de beleza andrógina, extremamente vaidoso, luxuoso e elegante. É tanto caçador nas matas quanto pescador nos rios.",
        historia: "Dono de muitos segredos, Erinlé domina não apenas a arte de caçar e pescar, mas também os princípios da medicina e das ervas curativas. Muito ligado à realeza e à riqueza, ele traz a fartura que vem tanto da terra quanto da água doce.",
        cores: "Azul muito claro, verde-água, branco e ouro.",
        ligacao: "Oxum, Iemanjá e Ossain."
      },
      {
        nome: "Odé Dana Dana",
        caracteristicas: "Caçador misterioso, arredio, noturno e feroz. É aquele que não tem medo da morte, habitando as áreas mais escuras e sombrias da mata.",
        historia: "É o destemido caçador que entra na floresta à noite e domina as forças dos Eguns (espíritos). É envolvido em grandes feitiços e não participa da vida social da tribo, dedicando-se inteiramente à magia e aos mistérios ocultos.",
        cores: "Azul-escuro e preto.",
        ligacao: "Exu, Omolu e Ossain."
      },
      {
        nome: "Odé Akueran (ou Akuerã)",
        caracteristicas: "Representa o caçador no auge do vigor físico. É o dono das aves silvestres e o provedor das carnes (o caçador que não deixa a tribo passar fome).",
        historia: "Responsável por trazer a fartura imediata, ele se veste com penas. Nos mitos, ele tem a capacidade de se transformar em um pássaro para alertar sobre invasões, sobrevoando as florestas para garantir a segurança de seu povo.",
        cores: "Azul-turquesa, verde-escuro e prateado.",
        ligacao: "Ossain, Oxumaré e Ogum."
      },
      {
        nome: "Odé Karé",
        caracteristicas: "Um caçador jovem, ágil e muito próximo do elemento água. Habita as nascentes cristalinas que brotam nas montanhas e florestas.",
        historia: "Caça nas margens dos rios e compartilha todo o seu território com a qualidade guerreira de Oxum, a Oxum Karé. Eles dividem a caça, a beleza, a intuição e até os mesmos assentamentos (objetos sagrados), sendo inseparáveis.",
        cores: "Azul-celeste, amarelo-ouro e verde claro.",
        ligacao: "Oxum (especialmente Oxum Karé) e Logun Edé."
      },
      {
        nome: "Odé Olaroke (ou Oloroke)",
        caracteristicas: "O grande rei. É a representação do caçador que abandonou a caça diária porque alcançou a majestade e agora governa seu povo com paz e sabedoria.",
        historia: "É o Oxóssi já coroado, pacífico, que traz o equilíbrio, o raciocínio claro e o apaziguamento dos conflitos. Não precisa mais se esconder nas matas, pois os súditos e outros caçadores trazem as riquezas e a fartura até seus pés.",
        cores: "Azul-claro e predominância absoluta do branco.",
        ligacao: "Oxalá (especialmente Oxalufã)."
      }
    ]
  },
  {
    slug: "logun",
    imagem: "/images/orixas/Logun.png",
    nome: "Logun Edé",

    descricao: `Logun Edé é o orixá da riqueza, da fartura, da beleza e da juventude. Filho de Oxum e Oxóssi (Odé Ibualama ou Erinlé), ele herda os encantos e o feitiço da mãe e a bravura e destreza do pai. Orixá de natureza dual e cíclica, o mito conta que ele vive seis meses nas águas doces dos rios com Oxum e seis meses nas matas caçando com Oxóssi. Representa a harmonia perfeita entre o masculino e o feminino, a elegância e a prosperidade material.`,

    dominio: `O encontro das águas doces com as matas (as margens dos rios), as cachoeiras escondidas na floresta, a caça, a pesca, as pedras preciosas, a vaidade e a riqueza.`,

    caracteristicaOrixa: `Símbolo máximo da juventude e da beleza, Logun Edé veste-se de forma luxuosa. Ele carrega em uma mão o Ofá (arco e flecha) de seu pai e, na outra, o Abebé (espelho) de sua mãe, além de usar o Irukerê (espanta-moscas). Possui um temperamento encantador, porém instável. É um caçador feroz e um pescador vaidoso, transitando de forma absoluta entre a brutalidade instintiva da caça e a doçura sedutora da água.`,

    cor: `Amarelo-ouro e azul-turquesa (em algumas casas, o verde-claro no lugar do azul).`,

    semana: `Quinta-feira.`,

    caracteristicasFilhos: `Os filhos de Logun Edé são extremamente belos, vaidosos, elegantes e carismáticos. Possuem um magnetismo natural que atrai olhares e paixões. Amam o luxo, o conforto e detestam a mediocridade ou a sujeira. Possuem uma personalidade dupla marcante: podem ser doces, diplomáticos e afetuosos em um momento, e logo em seguida se tornarem orgulhosos, distantes, geniosos e autoritários. São astutos, observadores e muito independentes.`,

    qualidades: [
      {
        nome: "Logun Edé Laro (ou Laró)",
        caracteristicas: "É a face mais jovem, vaidosa e sedutora de Logun Edé, com uma predominância muito maior da energia de Oxum.",
        historia: "Vive nas margens dos rios e prefere a pesca à caça pesada. É um príncipe cercado de ouro e luxo, muito focado na magia das águas e na intuição. Seu lado maternal/afetuoso é mais aflorado, sendo apaziguador e diplomático.",
        cores: "Amarelo-ouro predominante com toques sutis de azul-celeste.",
        ligacao: "Oxum."
      },
      {
        nome: "Logun Edé Apanã (ou Apanan)",
        caracteristicas: "É o caminho de Logun Edé em sua fase adulta e viril. Um guerreiro caçador, muito mais rude e menos focado na vaidade.",
        historia: "Traz forte predominância de Oxóssi (Odé). Prefere embrenhar-se no meio da mata fechada para caçar animais de grande porte do que se olhar no espelho. É o provedor implacável, mais sério e destemido.",
        cores: "Azul-turquesa ou verde escuro, com poucos detalhes em dourado.",
        ligacao: "Oxóssi."
      },
      {
        nome: "Logun Edé Fara",
        caracteristicas: "Uma qualidade mais agressiva e impaciente. É um Logun Edé forjado para a guerra e para o confronto físico.",
        historia: "Diferente de suas versões mais pacíficas, Logun Fara caminha nas trilhas abertas a ferro. Aprendeu a usar a espada e possui a ferocidade de Ogum, abrindo seus próprios caminhos e protegendo seu território com violência se necessário.",
        cores: "Azul escuro, amarelo e toques de vermelho ou prateado.",
        ligacao: "Ogum e Oxóssi."
      },
      {
        nome: "Logun Edé Ygbo (ou Igó)",
        caracteristicas: "Misterioso, noturno e feiticeiro. É o príncipe das matas obscuras que carrega consigo conhecimentos ancestrais sobre ervas e magia.",
        historia: "É aquele que não gosta de aparecer ou de estar no meio das festividades. Caminha pelas sombras da floresta e tem ligações com o mundo espiritual, as curas e os mistérios profundos que só a mata guarda.",
        cores: "Verde fechado, azul escuro e palha da costa.",
        ligacao: "Ossain e Exu."
      },
      {
        nome: "Logun Edé Alàpà",
        caracteristicas: "É um Logun maduro, sereno e pacífico. Representa a nobreza em sua forma mais pura, desapegado da guerra e das paixões intensas.",
        historia: "Caminha em águas muito límpidas e pedras brancas. É o arquétipo da sabedoria precoce, aquele jovem que já possui o conhecimento e a calma dos mais velhos. Traz paz aos ambientes.",
        cores: "Azul muito claro, amarelo-pálido e grande predominância do branco.",
        ligacao: "Oxalá (especialmente Oxalufã)."
      },
      {
        nome: "Logun Edé Ibá",
        caracteristicas: "É o caçador das águas lamacentas e pântanos. Uma qualidade mais densa, sofrida e conectada com a terra molhada e a cura.",
        historia: "Ligado aos itans que o colocam como filho de Odé Ibualama. Tem conhecimento sobre as doenças e as curas, não sendo tão vaidoso quanto os demais. Caminha sob o sol quente que evapora as águas dos rios.",
        cores: "Amarelo-ouro, azul-piscina e detalhes em marrom ou palha.",
        ligacao: "Omolu/Obaluaê."
      }
    ]
  },
  {
    slug: "ossaim",
    imagem: "/images/orixas/Ossaim.png",
    nome: "Ossaim",

    descricao: `Ossaim é o orixá das folhas sagradas, da medicina natural e dos segredos botânicos. Ele é o detentor do conhecimento absoluto sobre o poder curativo, ritualístico e mágico das plantas (o 'ewé'). Sem Ossaim, nenhum ritual de candomblé pode ser realizado, pois é ele quem concede o Axé contido nas folhas para sacralizar o ambiente, os objetos e os iniciados.
    
    Junto a Ossaim, o pequeno Aroni habita as matas, sendo conhecido como o seu
curandeiro. É ele quem lhe ensina o poder medicinal de suas ervas, mas, em compensação,
desconhece as palavras mágicas que este orixá utiliza para despertar liturgicamente os
poderes delas. É aí que reside a primazia de um sobre o outro: Aroni conhece, Ossâim cura,
e os dois se complementam!`,

    dominio: "As florestas, as ervas medicinais, a cura, os segredos da natureza, a botânica e o uso litúrgico das folhas para fins rituais e terapêuticos.",

    caracteristicaOrixa: "É uma divindade solitária, independente e profundamente conectada com o mistério da terra. É representado com uma perna só, o que simboliza a sua singularidade e o fato de não precisar de apoio externo para se mover ou se manter firme. Carrega o 'Ossé', uma haste de ferro com um pássaro no topo, que representa sua capacidade de voar sobre os segredos das matas. É avesso ao barulho e à confusão, preferindo o silêncio da floresta.",

    cor: "Verde, em todos os seus tons.",

    semana: "Quinta-feira.",

    caracteristicasFilhos: "Os filhos de Ossaim (ewessi) são indivíduos observadores, discretos, inteligentes e muitas vezes reservados. Possuem uma forte inclinação para o estudo, para a natureza e para as artes de cura ou terapias naturais. São pessoas que valorizam sua própria companhia, não sendo dependentes de grandes grupos para se sentirem completos. Têm uma intuição aguçada, são muito organizados com suas ideias e, tal como seu pai orixá, gostam de manter seus segredos e planos protegidos de curiosos.",

    qualidades: [
      {
        nome: "Ossaim Ague",
        caracteristicas: "A face mais ligada aos segredos da floresta densa e ao conhecimento das plantas venenosas e seus antídotos.",
        historia: "É considerado o guardião das plantas que possuem o poder de transformar a vida e a morte. Caminha com grande autonomia e é muito solicitado em rituais de quebra de feitiços complexos.",
        cores: "Verde escuro e tons de marrom.",
        ligacao: "Oxóssi e Obaluaê."
      },
      {
        nome: "Ossaim Adadê",
        caracteristicas: "Uma qualidade que se apresenta com maior proximidade ao convívio humano e às necessidades de cura diária.",
        historia: "É o Ossaim que 'desce' às casas para ensinar o uso das ervas que curam enfermidades físicas. É uma face mais acessível e comunicativa, muito presente nos rituais de saúde.",
        cores: "Verde folha e branco.",
        ligacao: "Oxalá e Iemanjá."
      },
      {
        nome: "Ossaim Ossé",
        caracteristicas: "Aquele que carrega o pássaro de ferro e domina a magia do vôo sobre as copas das árvores.",
        historia: "Ligado aos mistérios que estão no topo das árvores (onde a energia do céu toca a terra). É o Ossaim da visão periférica e do conhecimento que vem de cima.",
        cores: "Verde vivo e amarelo.",
        ligacao: "Orunmilá e Xangô."
      },
      {
        nome: "Ossaim Morotin",
        caracteristicas: "Um Ossaim que habita as matas baixas e arbustos, sendo muito ligado aos ciclos das ervas que crescem perto do solo.",
        historia: "Sua história está ligada à proteção dos caminhos rasteiros. É um Ossaim que conhece os segredos daquilo que é pequeno e aparentemente insignificante, mas que possui grande poder mágico.",
        cores: "Verde musgo e tons terrosos.",
        ligacao: "Ogum e Exu."
      },
      {
        nome: "Ossaim Tanimola",
        caracteristicas: "Ligado ao tempo e ao conhecimento ancestral armazenado nas raízes das árvores milenares.",
        historia: "É a face que entende o tempo das estações e o tempo do amadurecimento das plantas. É um Ossaim que guarda a sabedoria dos antepassados botânicos.",
        cores: "Verde escuro e tons de cinza ou bege.",
        ligacao: "Nanã e Obaluaê."
      },
      {
        nome: "Ossaim Quere",
        caracteristicas: "A face mais ágil, dinâmica e caçadora de Ossaim.",
        historia: "Caminha próximo a Oxóssi, sendo o Ossaim que indica onde a caça se esconde através do movimento das folhas. É um Ossaim extremamente rápido e alerta.",
        cores: "Verde claro e turquesa.",
        ligacao: "Oxóssi e Logun Edé."
      }
    ]
  },
  {
    slug: "omulu",
    imagem: "/images/orixas/Omulu.png",
    nome: "Omulu",

    descricao: `Ọmọlu, também conhecido como Obaluaiyê tem o seu nome traduzido como “rei senhor da terra”, é o orixá das doenças, da cura, da terra e da transformação. Ele é o senhor das pestes e das epidemias, mas também o detentor do poder de curá-las. Representa o ciclo da vida, da morte e do renascimento, sendo o guardião dos mortos (Eguns) e o orixá que governa o interior da terra (o solo) e os cemitérios.
    Obaluaiê possui um símbolo portentoso que o caracteriza, o xaxará (ṣáṣárá), feito
com as nervuras das folhas novas das palmeiras. O xaxará é enfeitado com pequeninas
cabaças que representam a contenção de remédios ou substâncias poderosas para produzir
feitiços ou outros fundamentos. E também servem para espalhar e para limpar as doenças
do mundo, ou para proporcionar a cura e trazer a tranqüilidade.Possuidor de vários símbolos, Obaluaiê tem no cordão de laguidibá seu principal fiode-
contas e também o brajá, colar feito com
carreiras de búzios superpostos.`,

    dominio: `A saúde, as doenças contagiosas, a terra, o interior das florestas (onde se escondem as enfermidades), o cemitério, a transformação e a passagem para o mundo espiritual.`,

    caracteristicaOrixa: `É um orixá severo, misterioso e reservado. Devido à sua aparência coberta por chagas (que escondem sua beleza radiante), ele se veste com o Azê (uma vestimenta de palha da costa que cobre todo o corpo e o rosto). Carrega o Xaxará, um feixe de palha decorado com búzios que representa o poder sobre as doenças e os espíritos. É reverenciado pelo seu profundo conhecimento da cura e seu poder de purificação.`,

    cor: `Preto, branco e vermelho (ou palha).`,

    semana: `Segunda-feira.`,

    caracteristicasFilhos: `Os filhos de Obaluaiyê (omolussi) são frequentemente reservados, introspectivos, observadores e muito responsáveis. Possuem um grande senso de sacrifício e dedicação, sendo pessoas que cuidam do bem-estar dos outros. Podem apresentar uma tendência à melancolia, mas possuem uma força interior admirável. São leais, determinados, protetores e possuem uma conexão profunda com o mistério, a espiritualidade e a capacidade de superação de grandes desafios.`,

    qualidades: [
      {
        nome: "Ọmọlu Jagun",
        caracteristicas: "Uma qualidade jovem, guerreira e extremamente ativa.",
        historia: "Caminha como um guerreiro que usa suas armas para combater as doenças e as energias negativas. É muito dinâmico e tem forte ligação com a defesa e a abertura de caminhos.",
        cores: "Branco e vermelho.",
        ligacao: "Ogum e Iansã."
      },
      {
        nome: "Ọmọlu Azonwa",
        caracteristicas: "Qualidade ligada ao mistério profundo das matas e das ervas curativas.",
        historia: "Conhece o segredo das plantas que curam e das que matam. É uma face que atua diretamente na medicina ritualística e no equilíbrio das energias corporais.",
        cores: "Verde escuro, preto e palha.",
        ligacao: "Ossain."
      },
      {
        nome: "Ọmọlu Sapata",
        caracteristicas: "A qualidade mais temida, senhor das pestes e da varíola.",
        historia: "É a face que governa o poder de punição através das doenças. É muito respeitado e suas oferendas são feitas com extremo rigor para garantir a proteção e a saúde.",
        cores: "Preto, vermelho e branco.",
        ligacao: "Nanã."
      },
      {
        nome: "Ọmọlu Avimaje",
        caracteristicas: "O senhor da terra que cura e transforma.",
        historia: "Focado na cura física e na regeneração dos tecidos e da saúde. É muito invocado em rituais para afastar infecções e promover a recuperação rápida de enfermos.",
        cores: "Branco e preto.",
        ligacao: "Oxalá."
      },
      {
        nome: "Ọmọlu Kuêo",
        caracteristicas: "Qualidade de Obaluaiyê ligada aos ancestrais.",
        historia: "Representa a conexão com o passado e o respeito aos mortos. Atua na pacificação dos espíritos e no aconselhamento espiritual de seus filhos.",
        cores: "Preto, branco e tons de cinza.",
        ligacao: "Nanã e Egungun."
      },
      {
        nome: "Ọmọlu Agbe",
        caracteristicas: "Ligado às águas profundas e ao barro que cura.",
        historia: "Trabalha a terra úmida onde o rio se encontra com a lama. É uma face que apazigua e suaviza os sofrimentos, trazendo o frescor da água para a terra seca.",
        cores: "Preto, branco e azul escuro.",
        ligacao: "Iemanjá."
      }
    ]
  },
  {
    slug: "oxumare",
    imagem: "/images/orixas/Oxumare.png",
    nome: "Oxumare",

    descricao: `Òṣùmàrè é o orixá do movimento, da transformação, do ciclo da vida e da dualidade. É representado pela serpente e pelo arco-íris, simbolizando a ponte entre o céu e a terra, e a capacidade de transitar entre estados opostos: masculino e feminino, riqueza e pobreza, água e fogo.`,
    dominio: `O movimento cíclico da natureza, a chuva, o arco-íris, a serpente, a fortuna, o comércio e a renovação constante da vida.`,
    caracteristicaOrixa: `Sua energia é instável e dinâmica, nunca permanecendo em um único estado. Carrega símbolos como a serpente (Dan) de metal e o arco, representando sua agilidade e conexão com os mistérios cósmicos. É um orixá que rege a fertilidade e a abundância, sendo responsável por trazer a prosperidade através da mudança e da adaptação.`,
    cor: `Amarelo, verde e as cores do arco-íris.`,
    semana: `Terça-feira.`,
    caracteristicasFilhos: `Os filhos de Òṣùmàrè são conhecidos por sua capacidade de adaptação, versatilidade e inteligência rápida. São pessoas que passam por muitas transformações ao longo da vida, mudando frequentemente de interesses ou caminhos. Possuem um magnetismo natural, são vaidosos, elegantes e possuem uma mente aguçada para negócios e negociações. São frequentemente descritos como cíclicos, alternando entre períodos de grande expansão e introspecção.`,
    qualidades: [
      {
        nome: "Dan",
        caracteristicas: "Qualidade de Òṣùmàrè ligada diretamente à terra e à serpente.",
        historia: "Representa a forma mais ancestral e telúrica, focada na fertilidade da terra e na abundância.",
        cores: "Verde e amarelo.",
        ligacao: "Nanã."
      },
      {
        nome: "Bessen",
        caracteristicas: "Uma face mais dinâmica e ligada ao movimento constante.",
        historia: "Foca na energia do arco-íris como força de transformação rápida e cura através da luz.",
        cores: "Cores vibrantes do arco-íris.",
        ligacao: "Ossain."
      },
      {
        nome: "Araká",
        caracteristicas: "Ligado às águas e ao céu, manifestando-se nos fenômenos climáticos.",
        historia: "Conecta-se com a chuva e a capacidade de transmutar os estados da água.",
        cores: "Azul e tons prateados.",
        ligacao: "Iemanjá."
      },
      {
        nome: "Frekete",
        caracteristicas: "Uma qualidade mais jovem e irrequieta.",
        historia: "Manifesta-se em mudanças súbitas e inesperadas, agindo com rapidez e astúcia.",
        cores: "Amarelo intenso e verde.",
        ligacao: "Exu."
      },
      {
        nome: "Dambirá",
        caracteristicas: "Face que transita entre o mundo dos vivos e dos mortos.",
        historia: "Possui ligação com a ancestralidade e o poder da regeneração.",
        cores: "Preto, branco e amarelo.",
        ligacao: "Omolu."
      },
      {
        nome: "Akarin",
        caracteristicas: "Representa a sabedoria contida no ciclo do tempo.",
        historia: "Focado no aprendizado e no acúmulo de conhecimento ao longo dos ciclos de vida.",
        cores: "Amarelo ouro e detalhes em bronze.",
        ligacao: "Orunmila."
      }
    ]
  },
  {
    slug: "iroko",
    imagem: "/images/orixas/Iroko.png",
    nome: "Iroko",

    descricao: `Iroko é o orixá que rege a árvore sagrada de mesmo nome, sendo considerado um dos orixás mais antigos do panteão iorubá. Ele é a representação da própria ancestralidade, do tempo, das raízes que sustentam o mundo e da conexão entre o Orun (céu) e o Aiyé (terra). É o guardião do tempo e das tradições.`,
    dominio: `O tempo, a longevidade, as árvores centenárias, a ancestralidade e a conservação das tradições.`,
    caracteristicaOrixa: `Sua energia é imponente, estável e profunda. Iroko não é um orixá de movimento frenético, mas de contemplação e estabilidade. Sua presença é sentida através das grandes raízes que sustentam a vida e a história. É um orixá severo, que exige respeito às leis naturais e aos ancestrais, sendo o patrono daqueles que buscam a sabedoria através da paciência.`,
    cor: `Branco, marrom e cinza (tons que remetem à terra e aos troncos das árvores).`,
    semana: `Domingo.`,
    caracteristicasFilhos: `Os filhos de Iroko são pessoas geralmente calmas, observadoras, pacientes e dotadas de uma sabedoria profunda. Valorizam as tradições, a história familiar e possuem um forte senso de dever. Tendem a ser reservados, analíticos e muitas vezes sentem uma conexão especial com a natureza, especialmente com árvores e espaços ancestrais. São fiéis aos seus princípios e buscam estabilidade em todas as áreas da vida.`,
    qualidades: [
      {
        nome: "Iroko Lomi",
        caracteristicas: "Ligado às raízes que buscam água nas profundezas.",
        historia: "Representa o tempo que nutre a vida através do elemento água, garantindo a longevidade.",
        cores: "Branco e azul claro.",
        ligacao: "Oxum."
      },
      {
        nome: "Iroko Omo",
        caracteristicas: "Focado na preservação dos descendentes e da linhagem.",
        historia: "Atua na proteção da infância e no crescimento seguro das novas gerações.",
        cores: "Branco e verde.",
        ligacao: "Iemanjá."
      },
      {
        nome: "Iroko Iro",
        caracteristicas: "A qualidade que guarda o tempo puro e intocado.",
        historia: "Manifesta-se nas árvores mais antigas, onde o tempo parece parar e os segredos ancestrais são preservados.",
        cores: "Branco absoluto.",
        ligacao: "Oxalá."
      },
      {
        nome: "Iroko Kun",
        caracteristicas: "Ligado à força da madeira e do tronco que sustenta o mundo.",
        historia: "Representa a estrutura física e a capacidade de resistir às tempestades do tempo.",
        cores: "Marrom e branco.",
        ligacao: "Ogum."
      },
      {
        nome: "Iroko Agba",
        caracteristicas: "O Iroko ancião, detentor de toda a história.",
        historia: "É a face que orienta os mais novos através da sabedoria acumulada pelos séculos.",
        cores: "Cinza e branco.",
        ligacao: "Nanã."
      },
      {
        nome: "Iroko Olo",
        caracteristicas: "Ligado ao ciclo de renovação e queda das folhas.",
        historia: "Representa o desapego necessário para que o novo tempo possa florescer.",
        cores: "Marrom e tons de outono.",
        ligacao: "Obaluaê."
      }
    ]
  },
  {
    slug: "xango",
    imagem: "/images/orixas/Xango.png",
    nome: "Xango",

    descricao: `Ṣàngó (Xangô) é o orixá do trovão, do fogo, da justiça, dos raios e da sabedoria. É o rei lendário de Ọ̀yọ́, conhecido por sua força imponente, autoridade incontestável e senso de retidão. Como um grande soberano, ele é o administrador da justiça divina, punindo os mentirosos, os ladrões e os injustos com a força devastadora de seu machado de duas lâminas (Oṣé Ṣàngó).`,

    dominio: `A justiça, o fogo, os trovões, as pedreiras, o poder real, a política, a administração pública e o equilíbrio social.`,

    caracteristicaOrixa: `É um orixá altivo, vaidoso, viril e profundamente ligado ao poder da palavra. Suas cores são o vermelho e o branco, simbolizando a paixão e a pureza de espírito necessária para julgar. Ele não admite que suas decisões sejam questionadas. Nos itans, é o senhor do fogo que vive nas pedreiras e é acompanhado por suas esposas Oya, Oxum e Obá, que representam diferentes aspectos de sua vida e poder.`,

    cor: `Vermelho e branco.`,

    semana: `Quarta-feira.`,

    caracteristicasFilhos: `Os filhos de Xangô são líderes natos, dotados de grande inteligência, autoridade e magnetismo pessoal. Possuem um forte senso de justiça e frequentemente assumem cargos de responsabilidade ou liderança. São pessoas generosas, mas que podem se tornar extremamente coléricas e autoritárias quando se sentem injustiçadas. Têm enorme vitalidade, são muito vaidosos, amam o luxo, o poder e a convivência social.`,

    qualidades: [
      {
        nome: "Ṣàngó Airá (Airá)",
        caracteristicas: "Uma das qualidades mais antigas e ligadas aos fenômenos atmosféricos, especialmente aos ventos que precedem a tempestade.",
        historia: "Airá é muito ligado a Oxalufã e, por vezes, veste-se quase inteiramente de branco. É um Xangô mais sábio, benevolente e apaziguador, agindo como um mediador entre os conflitos da terra e a paz celestial.",
        cores: "Branco e detalhes em vermelho.",
        ligacao: "Oxalufã."
      },
      {
        nome: "Ṣàngó Baru",
        caracteristicas: "É um dos caminhos mais severos e temidos de Xangô, extremamente ligado à guerra e à destruição pelo fogo.",
        historia: "Baru é o Xangô que luta ferozmente na frente das batalhas. Diz-se que ele é uma qualidade de Xangô que se fundiu com a energia de Iansã, possuindo uma agilidade e ferocidade incomuns.",
        cores: "Vermelho escuro e marrom.",
        ligacao: "Iansã."
      },
      {
        nome: "Ṣàngó Aganju",
        caracteristicas: "O Xangô das pedreiras, dos vulcões e das grandes elevações. É impetuoso, feroz e destemido.",
        historia: "Representa a força bruta da terra em erupção. Aganju é o desbravador que abre caminhos através da rocha sólida. É conhecido por seu temperamento explosivo e por nunca recuar diante de uma batalha.",
        cores: "Vermelho escuro e marrom.",
        ligacao: "Iemanjá."
      },
      {
        nome: "Ṣàngó Jakuta (Iakuta)",
        caracteristicas: "O Xangô justiceiro, aquele que 'arremessa pedras' contra os inimigos da justiça.",
        historia: "É o justiceiro implacável que pune os traidores. Sua força é a mais temida pelos que agem com desonestidade, pois ele é a personificação da lei que deve ser cumprida a qualquer custo.",
        cores: "Vermelho vivo e branco.",
        ligacao: "Oya."
      },
      {
        nome: "Ṣàngó Alafin",
        caracteristicas: "O Xangô rei, senhor de Ọ̀yọ́. Representa a política, o governo e a organização social.",
        historia: "É a face que foca na manutenção da ordem. Alafin é o diplomata que sabe usar o poder para manter a harmonia no reino, equilibrando a força com a estratégia administrativa.",
        cores: "Vermelho, branco e dourado.",
        ligacao: "Oxum."
      },
      {
        nome: "Ṣàngó Lubé",
        caracteristicas: "Um Xangô mais voltado para o povo e para a fertilidade da terra.",
        historia: "É o provedor que garante que não falte comida na mesa do seu povo. Lubé é o Xangô que protege a agricultura e o bem-estar da comunidade, sendo muito querido e generoso.",
        "cores": "Vermelho e amarelo.",
        ligacao: "Oxum e Obá."
      },
      {
        nome: "Ṣàngó Koso",
        caracteristicas: "O Xangô dos tambores, da música e da celebração.",
        historia: "Koso é o senhor da cultura e da arte. Ele habita o lugar onde o som do tambor ecoa para saudar os orixás. É um Xangô alegre, que traz a harmonia através da dança e do ritmo.",
        "cores": "Vermelho, branco e toques de marrom.",
        ligacao: "Exu."
      },
      {
        nome: "Ṣàngó Afonjá",
        caracteristicas: "Xangô guerreiro, estrategista e muito ligado aos antepassados.",
        historia: "Conhecido por sua astúcia, Afonjá é o Xangô que organiza a defesa e a estratégia militar para proteger o reino e suas tradições.",
        cores: "Vermelho e branco.",
        ligacao: "Ogum."
      }
    ]
  },
  {
    slug: "oya",
    imagem: "/images/orixas/Oya1.png",
    nome: "Oyá ",

    descricao: `Oyá, frequentemente chamada de Iansã no Brasil (do iorubá 'Ìyá mèsán ọ̀run' - a mãe dos nove céus), é a orixá dos ventos, dos raios e do Rio Níger (Odò Ọya). É uma divindade passional, guerreira e expansiva. Conhecida por ser a mulher de Ogum e, posteriormente, de Xangô, ela representa o movimento constante, a força feminina independente e o poder da transformação.`,

    dominio: `Os ventos, as tempestades, os raios, o fogo, os bambuzais e a porta de transição entre o mundo dos vivos (Aiyé) e dos mortos (Orun).`,

    caracteristicaOrixa: `Guerreira implacável e destemida, é a única orixá capaz de enfrentar e dominar os Eguns (espíritos dos mortos) utilizando seu Eruexin (um espanta-moscas feito de rabo de cavalo). Oyá é a própria metamorfose: segundo os itans, ela tem o poder de se transformar em um búfalo vermelho. Valente, leal e sedutora, ela roubou o segredo do fogo de Xangô e empunha uma espada de cobre para defender os seus.`,

    cor: `Vermelho, vinho, marrom, coral e, em suas qualidades ligadas à morte, o branco.`,

    semana: "Quarta-feira",

    caracteristicasFilhos: `Os filhos de Oyá (Iansã) são intensos, impulsivos, audaciosos e passionais. Possuem um temperamento forte e mudam de humor com a mesma rapidez da direção do vento. São líderes natos, batalhadores e não suportam ser dominados ou presos. Como uma tempestade, sua raiva é explosiva e devastadora, mas passa rápido, deixando o tempo limpo e sem guardar rancor profundo. São amigos extremamente leais e parceiros intensos.`,

    qualidades: [
      {
        nome: "Oyá Igbalé (ou Balé)",
        caracteristicas: "A mais temida, respeitada e misteriosa qualidade de Oyá. É fria, distante e carrega o poder absoluto sobre a morte e os espíritos desencarnados.",
        historia: "Recebeu de Obaluaê o domínio sobre os mortos e o poder de conduzir os Eguns. É a senhora dos cemitérios (o Balé) e a única que transita pelo submundo sem ser tocada pelas energias da morte. Trabalha com seu Eruexin para afastar os maus espíritos.",
        cores: "Predominantemente branco, podendo trazer detalhes em preto, cinza ou palha da costa.",
        ligacao: "Obaluaê/Omolu e Egungun."
      },
      {
        nome: "Oyá Onira",
        caracteristicas: "É uma qualidade guerreira, porém mais doce, ligada à fertilidade e às águas mansas que se encontram com os ventos. É a dona da cidade de Ira, na África.",
        historia: "Nos mitos, foi Oyá Onira quem ensinou Oxum Opará a guerrear e a lutar com a espada. Ela caminha sobre as águas doces e, em algumas lendas, atua como mãe de criação de Logun Edé.",
        cores: "Coral, rosa, vermelho-claro e amarelo-ouro.",
        ligacao: "Oxum (especialmente Opará), Oxóssi e Logun Edé."
      },
      {
        nome: "Oyá Bagã (ou Bagan)",
        caracteristicas: "Extremamente feroz, destemida e implacável na guerra. É conhecida por ser uma Oyá 'sem cabeça' (descentralizada), focada inteiramente na batalha e na caça.",
        historia: "Caminha nas florestas, pedreiras e estradas de terra. Não possui a vaidade das outras e está sempre armada. Luta lado a lado com os grandes orixás guerreiros para abrir caminhos e defender territórios.",
        cores: "Marrom, vermelho escuro, vinho e ferrugem.",
        ligacao: "Ogum e Oxóssi."
      },
      {
        nome: "Oyá Petu",
        caracteristicas: "É a manifestação da tempestade em seu estado mais violento. Representa os ventos fortes, os vendavais que derrubam árvores e o trovão estrondoso.",
        historia: "É a esposa inseparável de Xangô. Nos itans, ela é o vento furioso que sopra as chamas e antecede o raio que cai sobre  terra, sendo a força destruidora da natureza em fúria.",
        cores: "Vermelho fogo, marrom e cobre.",
        ligacao: "Xangô."
      },
      {
        nome: "Oyá Seno (ou Sinsirá)",
        caracteristicas: "Uma qualidade mais rara e reservada. Está ligada ao vento frio e úmido que passa pelas copas das árvores, espalhando sementes e folhas.",
        historia: "Diferente da maioria das Oyás que estão ligadas ao fogo ou aos mortos, Seno detém o segredo das folhas sagradas levadas pelo vento e atua na cura pelas ervas.",
        cores: "Vermelho, verde-folha ou coral.",
        ligacao: "Ossain e Oxóssi."
      },
      {
        nome: "Oyá Topè (ou Tópè)",
        caracteristicas: "Ligada ao fogo incandescente, ao calor extenuante e ao poder de queimar e transformar tudo o que toca. Mora nos espaços abertos.",
        historia: "Dona da energia do sol, dos astros e dos fenômenos atmosféricos de calor. Caminha com os guerreiros forjadores de metal, dominando as chamas que derretem o ferro.",
        cores: "Vermelho, bordô e branco.",
        ligacao: "Ogum e Xangô."
      }
    ]
  },
  {
    slug: "oba",
    imagem: "/images/orixas/Oba.png",
    nome: "Obá",

    descricao: `Obá é a orixá guerreira do rio que leva seu nome (Rio Obá, na Nigéria). Terceira e mais velha esposa de Xangô, é a deusa da guerra, da lealdade, 
da força física e da justiça. Conhecida por sua bravura ímpar, ela é o arquétipo da mulher forte, destemida e de dedicação incondicional, que luta de igual para igual
 com qualquer homem `,
    dominio: ` As águas revoltas, a pororoca (encontro das águas de rios diferentes ou do rio com o mar), o barro das margens dos rios, os redemoinhos, as batalhas
 físicas e a lealdade amorosa. `,
    caracteristicaOrixa: `É uma divindade severa, rústica, de grande força física e menos voltada para a vaidade que as outras Iabás. Carrega o alfange (espada),
 escudo de cobre ou madeira e, por vezes, ofá (arco e flecha). Na dança, ela esconde a orelha esquerda com a mão ou com seu escudo de cobre, em referência ao famoso 
ito (itan) no qual cortou a própria orelha para provar seu amor a Xangô, após ser enganada pela estratégia de Oxum. É a defensora dos injustiçados e das mulheres
 oprimidas`,
    cor: `Rosa-choque (maravilha),laranja, vermelho, ferrugem e acobreado.`,
    semana: ` Quarta-feira`,
    caracteristicasFilhos: `Os filhos de Obá são trabalhadores incansáveis, fortes, práticos e não têm medo das dificuldades e do batente pesado. São pessoas diretas,
 de extrema sinceridade, leais até as últimas consequências e não suportam injustiça, traição ou falsidade. Muitas vezes passam por grandes desilusões amorosas, pois
 se entregam de forma absoluta e costumam sofrer quando não recebem a mesma dedicação. Podem ser possessivos e ciumentos, mas são os amigos e parceiros mais fiéis e 
defensores que alguém pode ter ao lado.`,
    qualidades: [
      {
        nome: "Obá Gidó (ou Gidé) ",
        caracteristicas: " A mais aguerrida, valente e justiceira das qualidades de Obá. É a lutadora imbatível, corajosa e feroz, que veste armadura e não recua perante um desafio ",
        historia: "Nos itans, é a guerreira que desafiou quase todos os Orixás masculinos para provar a força da mulher, dominando a arte da guerra (a luta corpo a corpo e o manuseio da espada). Apenas foi superada pela astúcia e força de Ogum.",
        cores: "Vermelho escuro e rosa-choque brilhante, com detalhes em cobre. ",
        ligacao: "Ogum e Xangô ",
      },
      {
        nome: "Obá Sy (ou Siyú)",
        caracteristicas: " É uma qualidade mais madura, pacífica, maternal e ligada aos mistérios da natureza, do plantio e da cura. ",
        historia: " Possui profundo conhecimento das sementes e do sustento que vem da terra molhada pelas águas barrentas de seu rio. É uma Obá que guarda as armas para focar na proteção, na agricultura e na nutrição de seus filhos. ",
        cores: " Rosa claro e muito branco. ",
        ligacao: " Oxalá e Obaluaê/Omolu ",
      },
      {
        nome: " Obá Lomi ",
        caracteristicas: "Senhora das águas barrentas em movimento, das corredeiras perigosas e das enchentes avassaladoras. É mais ligada ao elemento água (em seu aspecto bruto) do que ao fogo ou terra. ",
        historia: "Governa a fúria do rio Obá em épocas de cheia, onde a correnteza arrasta com força tudo o que encontra pela frente. Representa a emoção descontrolada, mas também a força de limpar e abrir caminhos derrubando obstáculos. ",
        cores: "Rosa, salmão e vermelho coral.",
        ligacao: "Iemanjá, Oxum e Nanã ",
      },
      {
        nome: "Obá Lode (ou Lubí) ",
        caracteristicas: "Uma Obá extremamente austera, reservada e implacável nas questões de justiça, verdade e equilíbrio cósmico. ",
        historia: "Atua como a companheira inseparável das sentenças de Xangô. É ela quem executa as cobranças pelas promessas não cumpridas, punindo severamente a deslealdade, a mentira e os traidores.",
        cores: " Marrom, bordô e rosa-choque. ",
        ligacao: " Xangô e Exu. ",
      }

    ]
  },
  {
    slug: "oxum",
    imagem: "/images/orixas/Oxum.png",
    nome: " Oxum ",
    descricao: ` Oxum é uma das divindades mais cultuadas e amadas no panteão iorubá. Na África, seu culto é originário da região de Ijexá e da cidade de Osogbo, na Nigéria, por onde corre o rio que leva o seu nome (Rio Òṣun). Seu nome evoca a fluidez, a vida que corre pelas nascentes e a magia da feminilidade. `,
    dominio: ` O ponto de força de Oxum são as águas doces: os rios, os lagos, as nascentes e, especialmente, as cachoeiras.Enquanto Iemanjá é a vastidão do mar, Oxum é a água que corta a terra, fecunda o solo e traz o sustento (o ouro) em seu leito. `,
    caracteristicaOrixa: `É a deusa do amor, da diplomacia, da riqueza e da beleza. No entanto, reduzir Oxum apenas à "vaidade" é um erro comum. Ela é a grande senhora da estratégia. Nos mitos (itans), o que ela não consegue pela força física, ela conquista pela inteligência, pela sedução ou pela paciência.
Oxum é a protetora da gestação e das crianças recém-nascidas, acompanhando a formação da vida no ventre materno (que é, em si, um "lago" de águas doces).
Ela tem fortes ligações com as Iyami-Ajé (as feiticeiras e mães ancestrais), dominando magias poderosas e a arte da adivinhação pelos búzios (Erindilogun), que ela aprendeu e dividiu com os homens.
Seus principais símbolos sagrados são o Abebé (espelho de metal amarelo/dourado, que reflete a verdade e a beleza), o Idés (braceletes de metal) e, em suas qualidades guerreiras, o alfange (espada). `,
    cor: ` Suas cores clássicas são o amarelo, o dourado e o ouro-velho. Dependendo da qualidade (como nas mais velhas), ela também veste azul-claro ou rosa.`,
    semana: "Sábado ",
    caracteristicasFilhos: ` Os filhos e filhas de Oxum (Oxunsis) são como as águas de um rio: contornam os obstáculos com fluidez, mas desgastam a pedra mais dura com o tempo.
Diplomacia e Carisma: São pessoas magnéticas, elegantes, que atraem a atenção por onde passam e sabem usar as palavras para conquistar o que desejam. 
Emoção à Flor da Pele: Choram com facilidade, tanto de alegria quanto de raiva. No entanto, suas lágrimas muitas vezes são "armas" ou formas de purificação. Atrás do choro, costuma haver uma força e resiliência imensas.
Apreço pelo Belo: Gostam do conforto, do luxo, de perfumes, boas roupas e joias. Detestam a miséria e a desorganização.
Estratégia e Rancor: Nunca atacam de frente. Quando magoados, podem guardar rancor por muito tempo, esperando o momento exato e silencioso para dar o troco.
`,
    qualidades: [
      {
        nome: " Oxum Opará (ou Apará) ",

        caracteristicas:
          "É a face mais jovem e guerreira de Oxum. Impetuosa, de gênio forte e indomável, não aceita ser subjugada e é a única qualidade que utiliza ferramentas de guerra pesadas, carregando uma espada ao lado de seu espelho (abebé)  ",

        historia:
          "Nos mitos, ela abandona a tranquilidade dos rios para lutar nas frentes de batalha. Caminha lado a lado com Ogum e Iansã (Oyá), dividindo com eles a bravura dos ventos, das tempestades e o domínio sobre o ferro ",

        cores:
          " Amarelo-ouro mesclado com cores quentes, como o vermelho ou o rosa-choque. ",

        ligacao:
          " Ogum e Iansã (Oyá) "
      },
      {
        nome: " Oxum Yéyé Pondá (ou Ipondá) ",

        caracteristicas:
          "Jovem, elegante e extremamente desconfiada. É uma Oxum caçadora e guerreira, que domina a arte da estratégia e carrega consigo o espelho, o arco e flecha (ofá) ou uma pequena espada ",

        historia:
          " Nas lendas tradicionais, é a mãe mítica de Logun Edé. Ela vive no interior das matas e florestas, dividindo a caça, as trilhas e a riqueza natural com os orixás caçadores e ferreiros ",

        cores:
          "Amarelo e dourado claro. ",

        ligacao:
          "Oxóssi, Ogum e Logun Edé. "
      }, {
        nome: " Oxum Yéyé Karé (ou Akaré) ",

        caracteristicas:
          " Face guerreira e caçadora, é a senhora das águas doces que correm nas montanhas, nas pedras e no interior das florestas profundas. ",

        historia:
          "Trabalha, caça e governa junto com Oxóssi. Nos itans, ela compartilha com ele a fartura da caça e utiliza os mesmos símbolos da floresta, tendo o papagaio como um de seus animais sagrados. ",

        cores:
          "Amarelo, dourado e detalhes com  azuis ou verdes. ",

        ligacao:
          "Oxóssi "
      }, {
        nome: "Oxum Ijimu (ou Jimu) ",

        caracteristicas:
          "Uma das qualidades mais velhas, misteriosa e profunda conhecedora da feitiçaria. É dona das riquezas ocultas no fundo dos rios e possui um temperamento reservado, sábio e poderoso. ",

        historia:
          "Possui uma ligação íntima com as Iyami-Ajé (as mães ancestrais e feiticeiras). Nos mitos, ela domina magias antigas, sendo a guardiã de feitiços que a tornam temida e extremamente respeitada. ",

        cores:
          "Azul-claro ou rosa, usando muitos búzios e cristais (rejeita as cores quentes). ",

        ligacao:
          "Oxalá, Nanã e Iyami-Ajé. "
      },
      {
        nome: "Oxum Yéyé Ipopô",

        caracteristicas:
          "  Qualidade maternal e curandeira, fortemente ligada à agricultura, à terra fértil, ao plantio e ao conhecimento sobre as ervas.",

        historia:
          "Cuida das plantações e do sustento que vem da terra. Nos itans, ela trabalha nos campos e domina o uso das folhas e raízes que curam e alimentam, operando ao lado dos orixás da saúde",

        cores:
          " Tons mais fechados e envelhecidos, como ouro velho e amarelo pálido. ",

        ligacao:
          "Obaluaê/Omolu "
      },
      {
        nome: "Oxum Yéyé Odo ",

        caracteristicas:
          "Representa a própria nascente dos rios, a água mais pura e cristalina que brota da terra. É extremamente limpa, pacífica e purificadora. ",

        historia:
          "Mantém a pureza original das águas antes de tocarem o mundo material profano. É a Oxum que lava e purifica os caminhos, trazendo paz espiritual e equilíbrio. ",

        cores:
          " Predominantemente o branco e o amarelo muito claro. ",

        ligacao:
          " Orixás funfun (os orixás do branco, especialmente Oxalá). "
      },
      {
        nome: " Ọ̀ṣun Ọ̀mìníbú (Ominibu) ",

        caracteristicas:
          " Senhora das águas profundas, dos abismos aquáticos e dos redemoinhos. É melancólica, emotiva (conhecida por chorar muito), de feitiço pesado, maternal, mas bastante severa.",

        historia:
          " Domina os locais onde o rio se torna escuro e a correnteza puxa para o fundo. Nos rituais, trabalha com magias densas guardadas em cabaças e tem passe livre no encontro das águas doces com o mar ",

        cores:
          " Amarelo-ouro frequentemente mesclado com azul-claro ou rosa pálido. ",

        ligacao:
          "Xangô e Iemanjá "
      },
      {
        nome: "Oxum Abalô (Abalú) ",

        caracteristicas:
          "Matriarca madura e conselheira. É a mulher provedora, apaziguadora de conflitos, focada no acolhimento e na saúde, associada às águas lentas e lodosas. ",

        historia:
          "Por habitar pântanos e lagos onde a água se mistura à lama, conhece profundamente o mistério da vida e da morte. Atua como curandeira ancestral, conectando a fluidez da água com o poder da terra. ",

        cores:
          "Tons pastéis, amarelo-claro, rosa-bebê e muito branco, com contas na cor de mel ou cristal. ",

        ligacao:
          "Obaluaê/Omolu, Nanã Buruquê e Oxalá. "
      },
    ]
  },
  {
    slug: "ibeji",
    imagem: "/images/orixas/Ibeji.png",
    nome: "Ibeji",

    descricao: `Orixás gêmeos que representam a pureza, a alegria, a inocência e o início da vida, sendo associados ao nascimento e à infância.`,
    dominio: `Nascimento, infância, alegria, prosperidade e os ciclos renovadores da vida.`,
    caracteristicaOrixa: `Sua energia é ligada à força da vida que brota e se renova, sendo divindades que trazem o equilíbrio através da leveza e do otimismo.`,
    cor: `Rosa, azul-celeste e verde-água (variando conforme a nação).`,
    semana: `Domingo`,
    caracteristicasFilhos: `Pessoas geralmente alegres, comunicativas, com espírito jovem, que valorizam amizades, têm facilidade de perdoar e uma natureza voltada para a criatividade e o entusiasmo.`,
    qualidades: [
      {
        nome: "Taiwo",
        caracteristicas: "É o primeiro dos gêmeos a nascer, sendo considerado o que vai à frente para explorar o mundo.",
        historia: "Na tradição iorubá, acredita-se que Taiwo envia Kehinde para verificar se o mundo é um lugar bom para viver.",
        cores: "Rosa e azul",
        ligacao: "Ligado ao pioneirismo e à exploração.",
      },
      {
        nome: "Kehinde",
        caracteristicas: "O segundo gêmeo a nascer, possui uma personalidade que completa a do irmão.",
        historia: "É aquele que segue Taiwo, trazendo a sabedoria oculta e a continuidade dos ciclos.",
        cores: "Rosa e azul",
        ligacao: "Ligado à continuidade e à proteção do caçula.",
      },
      {
        nome: "Idowu",
        caracteristicas: "Criança nascida logo após o nascimento de gêmeos.",
        historia: "Considerado um espírito que traz uma energia especial de proteção e sorte para a família.",
        cores: "Variadas, tons pastéis",
        ligacao: "Ligado à harmonia familiar.",
      },
      {
        nome: "Alaba",
        caracteristicas: "Nome dado à criança que nasce após o nascimento de um Idowu.",
        historia: "Representa a constante renovação e o crescimento contínuo da linhagem.",
        cores: "Verde-água",
        ligacao: "Ligado ao desenvolvimento e à vida nova.",
      },
      {
        nome: "Ibeji (Geral)",
        caracteristicas: "A dualidade perfeita que equilibra a natureza humana.",
        historia: "Simbolizam que a felicidade é um estado que deve ser cultivado através da união.",
        cores: "Rosa e azul",
        ligacao: "Ligado à proteção da infância.",
      },
      {
        nome: "Omo Ibeji",
        caracteristicas: "Energia pura voltada para a realização de pedidos através da doçura.",
        historia: "Culta-se a energia das crianças para abrir caminhos bloqueados pela rigidez adulta.",
        cores: "Multicores",
        ligacao: "Ligado à pureza e aos pedidos infantis.",
      }
    ]
  },
  {
    slug: "ewa",
    imagem: "/images/orixas/Ewa.png",
    nome: " Ewa ",

    descricao: `Ewá, ou Yewá, é a orixá das matas inexploradas, da intuição, da vidência e do Rio Yewá. Filha de Nanã Buruquê e irmã de Oxumaré e Obaluaê/Omolu, ela é o arquétipo da pureza e da virgindade. É uma deusa guerreira, caçadora e de beleza exótica, que rejeita o contato masculino para se dedicar à preservação dos mistérios do mundo, da natureza e da castidade.`,

    dominio: `A neblina, as nuvens, o horizonte (o encontro do céu com a terra), o arco-íris menor, as florestas virgens e os rios inexplorados. Governa também o sexto sentido, a adivinhação, os cemitérios (entregando os corpos a Omolu) e o cosmos cósmico.`,

    caracteristicaOrixa: `É arisca, elegante, astuta e extremamente veloz. Carrega consigo um Ofá (arco e flecha), um arpão ou uma lança, e, em algumas tradições, cobras de metal, herança da família de Dan (serpente). Nos itans, Ewá pediu a Olorum para não se casar e refugiou-se no céu e nas matas, transformando-se na neblina e no pôr do sol. É a protetora das mulheres independentes, dotada de profunda magia e senhora absoluta da intuição.`,

    cor: `Vermelho escuro, rosa, maravilha, coral e, às vezes, amarelo e branco.`,

    semana: `Terça-feira (junto com seu irmão Oxumaré) ou Sábado (dia das grandes mães e Iabás).`,

    caracteristicasFilhos: `Os filhos de Ewá são considerados raros nos terreiros. Possuem uma beleza exótica, são muito misteriosos, tímidos e extremamente intuitivos e sensíveis (frequentemente possuem dons mediúnicos de vidência). Seu humor é instável, mudando rapidamente assim como o clima e as nuvens. São muito seletivos, observadores, desconfiados e protegem sua intimidade ferozmente. Não toleram falsidade e, quando magoados, se afastam silenciosamente para nunca mais voltar.`,

    qualidades: [
      {
        nome: "Ewá Gebeuyin (ou Gyboin)",
        caracteristicas: "A qualidade mais velha, severa e ligada aos mistérios da morte e transformação. É uma guerreira implacável, dona de feitiços fortes e que transita pelo cemitério.",
        historia: "É a face de Ewá que domina a névoa fria dos túmulos. Segundo os mitos, ela prepara os corpos e auxilia Omolu/Obaluaê, seu irmão, na passagem dos espíritos. Caminha sob o céu tempestuoso e na escuridão.",
        cores: "Vermelho escuro, bordô, rosa e preto.",
        ligacao: "Obaluaê/Omolu, Nanã e Iansã (Oyá Igbalé)."
      },
      {
        nome: "Ewá Awò (ou Awô)",
        caracteristicas: "Representa o arco-íris, o sol poente e o horizonte luminoso. É mais serena, maternal e profunda conocedora dos mistérios da adivinhação.",
        historia: "Dona da visão ampla e do sexto sentido. Nos itans, ela sobe aos céus ao lado de seu irmão Oxumaré, onde juntos formam o arco-íris duplo. É ela quem traz a harmonia após a tempestade, pintando o céu.",
        cores: "Rosa claro, coral, amarelo e branco.",
        ligacao: "Oxumaré e Oxum."
      },
      {
        nome: "Ewá Bamìò (ou Bamió)",
        caracteristicas: "É a grande caçadora, habitante das matas fechadas e das florestas mais densas onde nenhum ser humano jamais pisou.",
        historia: "Totalmente arredia ao convívio humano, prefere a companhia das plantas e dos animais selvagens. Ela manuseia o Ofá com precisão e conhece o segredo místico das folhas, ajudando na cura.",
        cores: "Rosa choque, vermelho e tons de verde claro ou palha.",
        ligacao: "Oxóssi e Ossain."
      },
      {
        nome: "Ewá Salamin (ou Fagbemi)",
        caracteristicas: "Ligada aos ventos quentes, ao fogo e à energia expansiva da natureza. É dinâmica, rápida e astuta, agindo com a velocidade do vento.",
        historia: "É a qualidade que mais interage com os guerreiros e dominadores do fogo, representando a neblina que sobe das águas quentes e as nuvens avermelhadas no fim da tarde, refletindo as chamas da justiça.",
        cores: "Vermelho vivo, coral e tons dourados.",
        ligacao: "Xangô e Iansã."
      }
    ]
  },
  {
    slug: "nana",
    imagem: "/images/orixas/Nana.jpeg",
    nome: "Nanã Buruquê",

    descricao: `Nanã Buruquê é a mais velha das Iabás, sendo considerada o orixá dos pântanos, do lodo, da morte e da sabedoria ancestral. Ela é o princípio da vida, pois é do seu lodo que o homem foi criado. É a mãe da longevidade e da paciência, regendo o ciclo que retorna à terra.`,
    dominio: `Os pântanos, o lodo, a lama, a criação da humanidade, a morte, a ancestralidade e a sabedoria dos mais velhos.`,
    caracteristicaOrixa: `Sua energia é serena, mas profundamente poderosa. Nanã é a guardiã das memórias e da origem de tudo. Carrega o Ibiri, um cetro feito de fibras de palmeira, símbolo de seu poder sobre a vida e a morte. Sua presença é respeitada como a de uma matriarca suprema que domina o mistério do retorno à terra.`,
    cor: `Lilás, roxo, branco e tons de cinza.`,
    semana: `Domingo.`,
    caracteristicasFilhos: `Os filhos de Nanã são pessoas calmas, observadoras, de poucas palavras e uma maturidade precoce. Têm uma ligação profunda com a tradição, com os ancestrais e com o cuidado com a memória. Costumam ser prudentes, metódicos e possuem uma autoridade natural que impõe respeito. São excelentes conselheiros e possuem uma força serena, capaz de enfrentar dificuldades com paciência e determinação.`,
    qualidades: [
      {
        nome: "Nanã Borokun",
        caracteristicas: "A qualidade mais ligada ao mistério profundo dos pântanos.",
        historia: "Representa a força da lama que sustenta a vida, focada na ancestralidade e na proteção da linhagem.",
        cores: "Roxo e cinza.",
        ligacao: "Omolu."
      },
      {
        nome: "Nanã Buruquê",
        caracteristicas: "A matriarca suprema que detém a sabedoria da criação.",
        historia: "É a forma mais completa, guardiã da memória de toda a humanidade e dos segredos de todas as coisas.",
        cores: "Lilás e branco.",
        ligacao: "Oxalá."
      },
      {
        nome: "Nanã Adjaosi",
        caracteristicas: "Ligada à cura através do lodo e da terra úmida.",
        historia: "Atua nos processos de regeneração e limpeza das dores, trazendo o equilíbrio entre a vida e a finitude.",
        cores: "Lilás claro e branco.",
        ligacao: "Ossain."
      },
      {
        nome: "Nanã Ybà",
        caracteristicas: "Representa o tempo e a experiência acumulada.",
        historia: "É a face que orienta sobre o uso do tempo e a importância de respeitar os ciclos da natureza.",
        cores: "Roxo e tons de terra.",
        ligacao: "Iroko."
      },
      {
        nome: "Nanã So",
        caracteristicas: "Uma qualidade que transita entre a água parada e a terra firme.",
        historia: "Focada na transição do espírito e no amparo àqueles que estão no fim de um ciclo.",
        cores: "Roxo e cinza.",
        ligacao: "Iemanjá."
      },
      {
        nome: "Nanã Ajun",
        caracteristicas: "A face guerreira e defensora da ancestralidade.",
        historia: "Protege os caminhos da linhagem e a integridade da história do seu povo contra interferências externas.",
        cores: "Roxo e vermelho escuro.",
        ligacao: "Ogum."
      }
    ]
  },
  {
    slug: "yemanja",
    imagem: "/images/orixas/Yemanja.png",
    nome: "Yemanjá",
    descricao: `O nome Iemanjá deriva da expressão iorubá Yèyé omo ejá, que significa "Mãe cujos filhos são peixes". Na África, ela é tradicionalmente uma divindade associada às águas e patrona do rio Ògùn, na região da Nigéria. Contudo, com a diáspora e a chegada da religião à América, ela passou a ser cultuada principalmente como a soberana e dona dos mares.`,
    dominio: `Iemanjá tem seu principal ponto de força e domínio nos mares, nas águas salgadas e também nos rios.

Dependendo de sua "qualidade" (caminho mítico), ela pode habitar diferentes espaços do litoral, como Iemanjá Ogunté, que vive nos arrecifes próximos à praia, exatamente no encontro das águas com as pedras.

Na teologia iorubá, ela transcende a natureza física e também atua como a protetora das cabeças (o Ori, que representa a mente e o destino de cada indivíduo).`,
    caracteristicaOrixa: `É conhecida universalmente como a "Senhora dos Mares" e frequentemente chamada de "mãe de todos os orixás".

Possui um instinto profundamente maternal, capaz de acolher e amar até mesmo aqueles que não foram gerados por ela, mas que foram entregues aos seus cuidados.

Segundo as lendas e itans, Iemanjá auxiliou Olodumare (o Deus Supremo) na criação do mundo; de seu ventre dilatado nasceram as estrelas, as nuvens e diversos outros orixás.

Apesar de ser associada ao amparo maternal e à fluidez, Iemanjá possui um lado indomável e guerreiro. Em caminhos como o de Ogunté ou Asaba, ela se mostra severa, perigosa e carrega armas de guerra, como espadas e facões forjados em ferro.

Seus principais símbolos sagrados são o Abebé (um espelho geralmente confeccionado em metal) e o alfange.`,
    cor: `Suas cores tradicionais incluem o azul-claro, o branco, o prateado e as contas em tons de cristal. Quando se manifesta em suas qualidades mais guerreiras, pode também vestir o verde-água, o verde escuro ou o azul noite. Em determinados períodos de resguardo, ela deve vestir estritamente o branco para ser acalmada.`,
    semana: "sabado",
    caracteristicasFilhos: `Os filhos e filhas de Iemanjá (frequentemente chamados de Iemanjassi) costumam carregar a profundidade, a utilidade e a instabilidade das marés.

São pessoas de arquétipo extremamente trabalhador, competentes, capazes e corretas em suas atitudes.

Demonstram dedicação integral àquilo que fazem e às pessoas que tomam para cuidar.

Carregam um forte senso de organização e uma notável mania de limpeza, características que saltam aos olhos de quem convive com eles.

Assim como as ondas do mar, que podem ser calmas e repentinamente destrutivas, seus filhos podem ser rancorosos, muito rígidos e não perdoam com facilidade quando são magoados.`,
    qualidades: [
      {
        nome: "Iemanjá Ogunté (Ogun-té)",

        caracteristicas:
          "É a face guerreira e jovem de Iemanjá. É severa, valente e carrega uma espada (alfange) e um escudo.",

        historia:
          "É a esposa de Ogum Alagbedé (Ogum ferreiro). Em seu mito, ela é a dona das águas que banham os arrecifes e as pedras, exatamente o local do choque entre a água e a terra dura.",

        cores:
          "Veste azul claro, azul noite, verde-água e branco. Usa cristal e pode ter detalhes em verde.",

        ligacao:
          "Possui forte enredo com Ogum e Oxóssi."
      },

      {
        nome: "Iemanjá Sessu (Sesu)",

        caracteristicas:
          "É a dona das águas turvas e da espuma que fica na beira da praia, misturada com a areia. É considerada uma qualidade muito séria, respeitada e um pouco esquecida ou voluntariosa.",

        historia:
          "Nos itans (lendas), é muito ligada às curas e às passagens. É ela quem lava as feridas do mundo. Sessu é uma Iemanjá que não gosta de ser apressada.",

        cores:
          "Veste verde-água, branco e prata.",

        ligacao:
          "Tem forte ligação com Obaluaê/Omolu e Oxumaré."
      },
      {
        nome: "Iemanjá Assabá (Asagbá ou Sabá)",

        caracteristicas:
          "É uma das qualidades mais velhas, perigosas e respeitadas. É descrita como mancando de uma perna e é a fiandeira sagrada.",

        historia:
          "É muito cultuada por ser a mais velha esposa de Oxalá. Não aceita erros e tem o poder de curar doenças graves.",

        cores:
          "Predominantemente branco e cristal translúcido.",

        ligacao:
          "Tem enredo direto e profundo com Oxalá e Orunmilá."
      },
      {
        nome: "Iemanjá Iyamassê (Iyá Masemalé)",

        caracteristicas:
          "É a grande mãe do rei do fogo. Representa a maternidade devotada, a proteção incondicional ao filho e a doçura.",

        historia:
          "É conhecida na teologia iorubá como a mãe de Xangô. Ela é a senhora das águas que acalmam o calor do fogo do trovão.",

        cores:
          "Geralmente veste branco e rosa ou azul claro com detalhes em coral/vermelho para honrar seu filho.",

        ligacao:
          "Ligação indissociável com Xangô."
      }
    ]
  },
  {
    slug: "oxala",
    imagem: "/images/orixas/Oxala.png",
    nome: "Oxala",

    descricao: `Òṣàlá (Oxalá) é o mais venerado dos orixás, considerado o pai de todos os outros. Ele representa a criação, a paz, a pureza, a sabedoria e a luz suprema. É o orixá que governa o branco e tudo o que é sagrado, simbolizando a maturidade, a paciência e a ética.`,
    dominio: `A criação da humanidade, a paz, o equilíbrio espiritual, a ética, a sabedoria, a luz e o princípio da vida.`,
    caracteristicaOrixa: `Sua presença é serena, digna e benevolente. Oxalá veste-se de branco, simbolizando a pureza de espírito e a ausência de conflitos. Carrega o Opaxorô, um cetro de metal que representa sua conexão entre o céu e a terra, e sua autoridade como patriarca. É o orixá que ensina a importância da retidão, do perdão e da tolerância.`,
    cor: `Branco (absolutamente).`,
    semana: `Sexta-feira.`,
    caracteristicasFilhos: `Os filhos de Oxalá são reconhecidos por sua natureza calma, paciente, diplomática e benevolente. Possuem um forte senso de justiça, ética e uma tendência natural à liderança baseada no exemplo. São pessoas que valorizam a paz, a ordem e o respeito, demonstrando uma sabedoria profunda e uma grande capacidade de acolhimento. Tendem a ser organizados e cuidadosos com seus ideais.`,
    qualidades: [
      {
        nome: "Oxalufã",
        caracteristicas: "Representa a forma mais idosa e sábia de Oxalá.",
        historia: "É o Oxalá ancião, que caminha com dificuldade pelo peso dos anos e das experiências, sendo o arquétipo da sabedoria que vem do tempo.",
        cores: "Branco e prata.",
        ligacao: "Nanã."
      },
      {
        nome: "Oxaguiã",
        caracteristicas: "Representa a forma jovem, guerreira e dinâmica de Oxalá.",
        historia: "É o Oxalá que inova, que traz a mudança e a tecnologia. Está sempre em movimento, carregando sua espada e escudo.",
        cores: "Branco e detalhes em azul claro.",
        ligacao: "Ogum."
      },
      {
        nome: "Ochalafen",
        caracteristicas: "A qualidade ligada ao início da criação.",
        historia: "Representa o momento em que a vida surge da luz suprema, trazendo clareza e propósito.",
        cores: "Branco puro.",
        ligacao: "Orunmila."
      },
      {
        nome: "Ochalaiyé",
        caracteristicas: "Focado na harmonia entre o céu e a terra.",
        historia: "Atua como o mediador que garante que a vontade divina seja manifestada com justiça no plano terrestre.",
        cores: "Branco e marfim.",
        ligacao: "Iemanjá."
      },
      {
        nome: "Ochaladê",
        caracteristicas: "A qualidade voltada para a realeza e o respeito.",
        historia: "Representa a autoridade máxima do patriarca que governa com bondade e dignidade.",
        cores: "Branco e transparências.",
        ligacao: "Xangô."
      },
      {
        nome: "Ochalabê",
        caracteristicas: "Ligado aos segredos da existência.",
        historia: "Representa o conhecimento profundo que só é revelado àqueles que buscam a evolução espiritual com pureza.",
        cores: "Branco e cinza claro.",
        ligacao: "Iroko."
      }
    ]
  }

]; 