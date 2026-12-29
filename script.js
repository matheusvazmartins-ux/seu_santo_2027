/* ==========================================================================
   Seu Santo para 2027 — Catálogo com Preferência de Sorteio, História,
   Frase Marcante, Versículo Temático e Oração
   ========================================================================== */

const slugify = str =>
  str.normalize("NFD")
     .replace(/[\u0300-\u036f]/g, "")
     .toLowerCase()
     .replace(/[^a-z0-9]+/g, "-")
     .replace(/(^-|-$)/g, "");

// Santos em DESTAQUE (weight: 4 = 4x mais chance de serem sorteados)
const FEATURED_SAINTS = [
  {
    name: "Santa Josefina Bakhita",
    weight: 4,
    category: "Esperança e Liberdade",
    bio: "Nascida no Sudão em 1869, Bakhita foi sequestrada na infância e vendida como escrava, sofrendo humilhações profundas até ser levada à Itália. Ali conheceu o Deus vivo e descobriu uma liberdade que ninguém podia tirar: a de ser filha amada do Pai. Batizada na fé católica, tornou-se religiosa das Filhas da Caridade Canossianas, dedicando a vida à humildade, ao perdão sincero e ao serviço aos mais frágeis.",
    intention: "Pela cura das feridas da alma, pelo perdão verdadeiro e pela liberdade interior em Cristo.",
    verse: "Gl 5,1",
    quote: "Se eu encontrasse aqueles mercadores de escravos que me sequestraram, eu me ajoelharia e beijaria suas mãos, pois se aquilo não tivesse acontecido, eu não seria cristã e religiosa hoje.",
    prayer: "Santa Josefina Bakhita, que transformastes o sofrimento em amor e perdão, intercedei por mim em 2027. Ajudai-me a encontrar a verdadeira liberdade em Cristo e a acolher a todos com mansidão e esperança. Amém."
  },
  {
    name: "Santa Madalena de Canossa",
    weight: 4,
    category: "Caridade e Serviço",
    bio: "Nascida em Verona (Itália) em 1774, em uma família nobre, Madalena abriu mão do conforto e da riqueza ao perceber o abandono dos pobres, órfãos e doentes. Fundou as Filhas e os Filhos da Caridade Canossianos com o lema de amar a Jesus Crucificado e fazê-lo conhecido e amado. Seu coração incansável tornou-se sinal de acolhida, educação e misericórdia para os esquecidos.",
    intention: "Para que saibamos reconhecer Jesus nos pobres e servir com generosidade.",
    verse: "Mt 25,40",
    quote: "O importante é que Jesus seja conhecido e amado.",
    prayer: "Santa Madalena de Canossa, mulher de caridade ardente e humilde, alcançai-me a graça de não me fechar no egoísmo, mas de amar e servir a Jesus nos irmãos que mais precisam. Amém."
  },
  {
    name: "São José Operário",
    weight: 4,
    category: "Trabalho e Família",
    bio: "Esposo castíssimo de Maria e pai adotivo de Jesus, José sustentou a Sagrada Família com seu ofício simples de carpinteiro em Nazaré. No silêncio do trabalho diário, ensinou ao próprio Filho de Deus o valor do esforço honesto, da paciência e da dignidade humana. A Igreja o venera como modelo de trabalhador fiel, protetor dos lares e amparo de todos que buscam o pão de cada dia.",
    intention: "Pelo trabalho digno, pela providência nos lares e por quem procura emprego em 2027.",
    verse: "Cl 3,23",
    quote: "No silêncio e na fidelidade de cada dia, cumprimos a vontade de Deus.",
    prayer: "São José Operário, modelo de todos os que trabalham, abençoai o meu esforço diário, guardai as famílias e não deixeis faltar o pão honesto em nossa mesa durante todo o ano de 2027. Amém."
  },
  {
    name: "Sagrada Família",
    weight: 4,
    category: "Igreja Doméstica",
    bio: "Jesus, Maria e José formaram o primeiro lar onde o Filho de Deus cresceu em sabedoria, estatura e graça. Mesmo enfrentando o exílio no Egito, a simplicidade de Nazaré e os desafios cotidianos, permaneceram unidos pela oração, pelo respeito e pela obediência ao Pai. São o modelo e o abrigo de todas as famílias cristãs que desejam caminhar juntas na fé.",
    intention: "Pela paz, diálogo, união e santificação de todos os lares.",
    verse: "Cl 3,14",
    quote: "Acima de tudo, porém, revesti-vos da caridade, que é o vínculo da perfeição.",
    prayer: "Jesus, Maria e José, nossa família vossa é! Abençoai nosso lar em 2027, afastai toda discórdia e fazei de nossa casa um lugar de perdão, oração e amor verdadeiro. Amém."
  },
  {
    name: "Santa Teresa D'Ávila",
    weight: 4,
    category: "Oração e Amizade com Deus",
    bio: "Mística espanhola do século XVI, reformadora do Carmelo e primeira mulher declarada Doutora da Igreja. Mesmo enfrentando doenças e incompreensões, fundou mosteiros e escreveu obras clássicas sobre a vida interior. Ensinou que a oração não é um fardo, mas um encontro íntimo de amizade com Deus, e que nada deve tirar a paz de quem confia no Senhor.",
    intention: "Pela perseverança na oração diária e pela paz interior diante das provações.",
    verse: "Jo 15,4",
    quote: "Nada te perturbe, nada te espante, tudo passa; Deus não muda. A paciência tudo alcança. Quem a Deus tem, nada lhe falta: só Deus basta.",
    prayer: "Santa Teresa de Jesus, mestra da oração, ensinai-me a cultivar uma amizade verdadeira com Deus em 2027. Dai-me coragem, paciência e um coração firme no que é eterno. Amém."
  },
  {
    name: "Nossa Senhora de Lourdes",
    weight: 4,
    category: "Cura e Esperança",
    bio: "Em 1858, na gruta de Massabielle, em Lourdes (França), a Virgem Maria apareceu 18 vezes à jovem humilde Bernadette Soubirous, apresentando-se como a Imaculada Conceição. Pediu oração, penitência e fez brotar uma fonte de água que se tornou sinal de consolo espiritual e físico para milhões de peregrinos do mundo inteiro.",
    intention: "Pelos enfermos, pela cura das doenças da alma e pelo fortalecimento da fé.",
    verse: "Lc 1,45",
    quote: "Eu sou a Imaculada Conceição. Rezai pela conversão dos pecadores.",
    prayer: "Ó Virgem Imaculada de Lourdes, Mãe de misericórdia e saúde dos enfermos, voltai o vosso olhar para mim e para minha família em 2027. Consolai os que sofrem e conduzi-nos sempre a Jesus. Amém."
  },
  {
    name: "São Francisco de Paula",
    weight: 4,
    category: "Humildade e Fé",
    bio: "Nascido na Calábria (Itália) em 1416, retirou-se ainda jovem para uma vida de oração e silêncio, atraindo discípulos que deram origem à Ordem dos Mínimos. Tinha como palavra-chave a 'Charitas' (caridade) e viveu com extrema simplicidade, intercedendo por milagres, pela reconciliação de inimigos e pela proteção dos humildes.",
    intention: "Pela virtude da humildade, pela caridade sincera e pela reconciliação.",
    verse: "Mt 11,29",
    quote: "Tudo é possível àquele que crê em Deus e vive na humildade.",
    prayer: "São Francisco de Paula, apóstolo da humildade e da caridade, intercedei junto ao Senhor para que eu viva 2027 com o coração simples, confiante e pronto para amar sem medida. Amém."
  },
  {
    name: "Santo Antônio de Pádua",
    weight: 4,
    category: "Pregação e Generosidade",
    bio: "Nascido em Lisboa em 1195 como Fernando de Bulhões, entrou para a Ordem dos Franciscanos movido pelo desejo missionário. Tornou-se um dos maiores pregadores do Evangelho de seu tempo, unindo profundo conhecimento das Escrituras a um amor concreto pelos pobres, endividados e aflitos. É proclamado Doutor da Igreja.",
    intention: "Pela generosidade, pelo pão de cada dia e pelo encontro de tudo o que nos falta na fé.",
    verse: "Mt 6,33",
    quote: "As ações falam mais alto que as palavras; que as vossas palavras falem pelos vossos atos.",
    prayer: "Santo Antônio, amigo dos pobres e mestre do Evangelho, rogai por mim em 2027. Ajudai-me a buscar sempre o Reino de Deus e a repartir o bem com alegria. Amém."
  },
  {
    name: "São Bento",
    weight: 4,
    category: "Oração e Proteção",
    bio: "Nascido em Núrsia (Itália) por volta de 480, Bento abandonou os estudos em Roma para buscar a Deus na solidão de Subiaco e depois em Monte Cassino. Escreveu a famosa Regra beneditina, resumida no lema 'Ora et Labora' (Reza e Trabalha), tornando-se o pai do monaquismo ocidental e padroeiro da Europa. Sua medalha é sinal de fé e proteção contra o mal.",
    intention: "Pela proteção espiritual das famílias, equilíbrio de vida e discernimento.",
    verse: "Sl 91,2",
    quote: "Reza e trabalha; a ociosidade é inimiga da alma.",
    prayer: "São Bento, abade fiel e intercessor poderoso, protegei a mim e à minha casa contra todo mal em 2027. Que a cruz sagrada seja minha luz e que eu saiba unir oração e trabalho com paz. Amém."
  },
  {
    name: "São Carlo Acutis",
    weight: 4,
    category: "Juventude e Eucaristia",
    bio: "Jovem italiano que viveu entre 1991 e 2006, apaixonado por futebol, videogame, programação e, acima de tudo, pela Eucaristia — que chamava de 'minha autoestrada para o Céu'. Usou seus conhecimentos de internet para catalogar milagres eucarísticos no mundo todo. Faleceu aos 15 anos de leucemia, oferecendo seu sofrimento pelo Papa e pela Igreja.",
    intention: "Pelos jovens, pelo bom uso da internet e por um amor renovado à Eucaristia.",
    verse: "Jo 6,35",
    quote: "Todos nascem originais, mas muitos morrem como fotocópias.",
    prayer: "São Carlo Acutis, que encontrastes em Jesus Eucarístico a alegria da vossa juventude, ajudai-me a viver 2027 com autenticidade, usando os dons de hoje para anunciar o Evangelho. Amém."
  },
  {
    name: "São João Paulo II",
    weight: 4,
    category: "Coragem e Esperança",
    bio: "Karol Wojtyła, nascido na Polônia em 1920, foi Papa por quase 27 anos. Viveu a dor da guerra e do totalitarismo, mas levou uma mensagem incansável de paz, defesa da vida e valorização da juventude a mais de 120 países. Criou as Jornadas Mundiais da Juventude e convidou o mundo inteiro a não ter medo de seguir Jesus Cristo.",
    intention: "Pela coragem diante dos desafios, pelas famílias e pela paz no mundo.",
    verse: "Jo 14,27",
    quote: "Não tenhais medo! Abri as portas a Cristo!",
    prayer: "São João Paulo II, pastor corajoso e amigo dos jovens, intercedei por mim em 2027 para que eu nunca tenha medo de viver a fé com alegria, verdade e firmeza. Amém."
  },
  {
    name: "Nossa Senhora das Graças",
    weight: 4,
    category: "Devoção Mariana",
    bio: "Em 1830, em Paris, a Virgem Maria apareceu a Santa Catarina Labouré com as mãos cheias de raios luminosos, revelando a Medalha Milagrosa. Explicou que os raios simbolizavam as graças que ela derrama sobre todos os que Lhe pedem com confiança. Desde então, milhões de fiéis recorrem à sua intercessão maternal.",
    intention: "Pela confiança filial em Maria e pelas graças necessárias em 2027.",
    verse: "Lc 1,28",
    quote: "Ó Maria, concebida sem pecado, rogai por nós que recorremos a vós.",
    prayer: "Ó Maria, concebida sem pecado, rogai por nós que recorremos a vós. Cobri-nos com o vosso manto de graças em 2027 e guardai nossos passos no caminho do vosso Filho Jesus. Amém."
  },
  {
    name: "Santa Madre Teresa de Calcutá",
    weight: 4,
    category: "Amor aos Pobres",
    bio: "Nascida na Macedônia do Norte em 1910, sentiu na Índia um 'chamado dentro do chamado' para deixar o convento e viver entre os mais pobres dos pobres nas ruas de Calcutá. Fundou as Missionárias da Caridade, dedicando toda a sua vida a cuidar de famintos, doentes e abandonados com ternura, sorriso e oração profunda.",
    intention: "Por um coração compassivo, atento aos que vivem na solidão e no abandono.",
    verse: "Mt 25,35",
    quote: "Nem todos podemos fazer grandes coisas, mas podemos fazer pequenas coisas com grande amor.",
    prayer: "Santa Teresa de Calcutá, ensinai-me a enxergar o rosto de Jesus em cada pessoa que eu encontrar em 2027, fazendo pequenas coisas com um amor imenso. Amém."
  }
];

// Demais santos (weight: 1 — catálogo completo)
const OTHER_SAINTS = [
  {name:"São Francisco de Assis",category:"Paz e Criação",bio:"Renunciou às riquezas familiares em Assis para viver radicalmente o Evangelho na simplicidade, fraternidade e amor a toda a criação.",intention:"Pela paz no lar e pelo cuidado com a natureza e os mais pobres.",verse:"Mt 5,9",quote:"Comece fazendo o que é necessário, depois o que é possível, e de repente você estará fazendo o impossível.",prayer:"São Francisco de Assis, fazei-me instrumento de paz onde houver ódio e de perdão onde houver ofensa em 2027. Amém."},
  {name:"Santa Teresinha do Menino Jesus",category:"Pequena Via",bio:"Carmelita francesa que faleceu aos 24 anos e foi proclamada Doutora da Igreja. Ensinou a 'Pequena Via': alcançar a santidade confiando plenamente em Deus nas pequenas ações do cotidiano.",intention:"Pela confiança filial em Deus nas tarefas simples de cada dia.",verse:"1Cor 13,13",quote:"Eu quero passar o meu céu fazendo o bem na terra.",prayer:"Santa Teresinha, ensinai-me a viver 2027 com simplicidade e amor em cada pequeno gesto. Amém."},
  {name:"São José",category:"Protetor das Famílias",bio:"Homem justo, esposo de Maria e guardião fiel do Menino Jesus. No silêncio e na obediência, protegeu a Sagrada Família em meio às provações.",intention:"Pelas famílias, pelos pais e por quem busca orientação.",verse:"Mt 1,24",quote:"Na escuta silenciosa de Deus nasce a verdadeira sabedoria.",prayer:"São José, guardião da Sagrada Família, velai por minha casa e por meus caminhos durante todo o ano de 2027. Amém."},
  {name:"Nossa Senhora Aparecida",category:"Padroeira do Brasil",bio:"Encontrada nas águas do rio Paraíba do Sul em 1717 por três pescadores, tornou-se sinal de esperança, amparo maternal e unidade para todo o povo brasileiro.",intention:"Pelo Brasil, pela paz e pela proteção das nossas famílias.",verse:"Lc 1,38",quote:"Eis aqui a serva do Senhor; faça-se em mim segundo a tua palavra.",prayer:"Nossa Senhora Aparecida, cobri o meu lar com o vosso manto sagrado e acompanhai cada passo de 2027. Amém."},
  {name:"Santa Rita de Cássia",category:"Causas Difíceis",bio:"Esposa, mãe e depois religiosa agostiniana, enfrentou perdas e conflitos familiares sem perder a fé. Tornou-se símbolo de perseverança, perdão e intercessão nas causas impossíveis.",intention:"Pelas causas difíceis e pela reconciliação familiar.",verse:"Lc 1,37",quote:"Para Deus, nada é impossível.",prayer:"Santa Rita de Cássia, intercedei por mim nas situações difíceis de 2027 e dai-me um coração perseverante. Amém."},
  {name:"São Padre Pio",category:"Oração e Confissão",bio:"Frade capuchinho italiano que passou horas diárias no confessionário e diante do altar, carregando os estigmas de Cristo com profunda humildade e amor pelos enfermos.",intention:"Pelos enfermos e pela fidelidade aos sacramentos.",verse:"Sl 34,18",quote:"Reze, espere e não se preocupe. A preocupação é inútil.",prayer:"São Padre Pio, ensinai-me a confiar tudo à misericórdia de Deus e a viver 2027 sem ansiedade. Amém."},
  {name:"Santa Dulce dos Pobres",category:"Caridade Brasileira",bio:"O Anjo Bom da Bahia dedicou toda a vida religiosa aos pobres e doentes de Salvador, erguendo hospitais e obras sociais a partir da confiança absoluta na Providência Divina.",intention:"Pelos pobres, doentes e profissionais da saúde.",verse:"Mt 25,40",quote:"O importante é fazer a caridade, não falar de caridade.",prayer:"Santa Dulce dos Pobres, despertai em mim um coração acolhedor e generoso durante todo o ano de 2027. Amém."},
  {name:"Santa Clara de Assis",category:"Luz e Confiança",bio:"Primeira seguidora de São Francisco, fundou a Ordem das Clarissas e viveu na pobreza evangélica, na oração constante e na adoração eucarística.",intention:"Pela luz de Cristo em nossas decisões importantes.",verse:"Jo 8,12",quote:"Olhai para Ele, contemplai-O e procurai imitá-Lo.",prayer:"Santa Clara de Assis, iluminai minhas escolhas em 2027 com a luz suave do Evangelho. Amém."},
  {name:"São Sebastião",category:"Padroeiro da Paróquia",bio:"Soldado romano convertido ao cristianismo, permaneceu firme na fé mesmo diante da perseguição e do martírio. É venerado como protetor contra epidemias, fome e guerra.",intention:"Pela coragem na fé e pela proteção de toda a nossa Paróquia.",verse:"Mt 10,22",quote:"Aquele que perseverar até o fim será salvo.",prayer:"Glorioso mártir São Sebastião, protegei nossa paróquia e fortalecei minha fé em cada desafio de 2027. Amém."},
  {name:"Santa Cecília",category:"Música e Arte",bio:"Jovem romana virgem e mártir, manteve seu coração unido a Deus pelo canto e pelo louvor, sendo aclamada como padroeira dos músicos e da música sacra.",intention:"Pelos músicos e por todos os que evangelizam pela arte.",verse:"Sl 150,6",quote:"Todo ser que respira louve o Senhor!",prayer:"Santa Cecília, ajudai-me a fazer da minha vida um cântico de louvor a Deus em 2027. Amém."},
  {name:"São Pedro",category:"Firmeza na Fé",bio:"Pescador da Galileia escolhido por Jesus para liderar os apóstolos. Mesmo após negar o Mestre, arrependeu-se, foi restaurado pelo amor e testemunhou a fé até o martírio em Roma.",intention:"Pelo Papa, pelos pastores e pela unidade da Igreja.",verse:"Lc 22,32",quote:"Senhor, a quem iremos? Tu tens palavras de vida eterna.",prayer:"São Pedro, rogai por mim para que minha fé não desfaleça e eu saiba recomeçar sempre em 2027. Amém."},
  {name:"São Paulo Apóstolo",category:"Evangelização",bio:"De perseguidor dos cristãos tornou-se o maior missionário dos primeiros séculos, anunciando o Evangelho pelo Mediterrâneo e escrevendo cartas fundamentais para a fé.",intention:"Pela conversão sincera e pelo ardor missionário.",verse:"Fl 4,13",quote:"Tudo posso naquele que me fortalece.",prayer:"São Paulo Apóstolo, dai-me coragem para anunciar o amor de Cristo onde quer que eu esteja em 2027. Amém."},
  {name:"São João Batista",category:"Humildade e Verdade",bio:"Primo e precursor de Jesus, preparou o caminho do Senhor no deserto com uma vida sóbria e fiel à verdade, apontando sempre para o Cordeiro de Deus.",intention:"Pela humildade e coerência de vida.",verse:"Jo 3,30",quote:"Importa que Ele cresça e que eu diminua.",prayer:"São João Batista, ajudai-me a diminuir meu orgulho para que Cristo brilhe mais em minha vida em 2027. Amém."},
  {name:"São Judas Tadeu",category:"Causas Impossíveis",bio:"Apóstolo fiel de Jesus, venerado pela tradição cristã como poderoso intercessor nas situações humanas mais difíceis e desesperadoras.",intention:"Pela esperança firme nas horas de provação.",verse:"Rm 12,12",quote:"Alegrai-vos na esperança, sede pacientes na tribulação e perseverai na oração.",prayer:"São Judas Tadeu, socorrei-me nas causas difíceis de 2027 e renovai sempre a minha esperança em Deus. Amém."},
  {name:"São Miguel Arcanjo",category:"Proteção Espiritual",bio:"O chefe dos exércitos celestes, cujo nome significa 'Quem como Deus?'. Defende o povo de Deus nas batalhas espirituais com força e fidelidade.",intention:"Pela proteção espiritual das famílias e pela paz.",verse:"Dn 12,1",quote:"Quem como Deus?",prayer:"São Miguel Arcanjo, defendei-nos no combate e sede nosso refúgio e proteção em todo o ano de 2027. Amém."},
  {name:"São Gabriel Arcanjo",category:"Escuta da Palavra",bio:"Mensageiro divino que anunciou a Maria a encarnação do Filho de Deus, trazendo a notícia que transformou a história da humanidade.",intention:"Pela escuta atenta da Palavra de Deus.",verse:"Lc 1,38",quote:"Alegra-te, cheia de graça, o Senhor está contigo!",prayer:"São Gabriel Arcanjo, ajudai-me a ouvir a voz de Deus e a dizer 'sim' com alegria em 2027. Amém."},
  {name:"São Rafael Arcanjo",category:"Cura e Caminhada",bio:"Companheiro de viagem de Tobias, cujo nome significa 'Deus cura'. É intercessor dos viajantes, dos doentes e dos casais que buscam a bênção divina.",intention:"Por cura física, emocional e proteção nos caminhos.",verse:"Tb 12,15",quote:"Bendizei a Deus e proclamai diante de todos o bem que Ele vos fez.",prayer:"São Rafael Arcanjo, caminhai comigo em 2027, curando minhas feridas e guiando meus passos em segurança. Amém."},
  {name:"São João Bosco",category:"Juventude",bio:"Sacerdote italiano que fundou os Salesianos para educar e acolher jovens em situação de vulnerabilidade, sempre com razão, religião e carinho.",intention:"Pelos jovens, pais e educadores.",verse:"Pr 22,6",quote:"Basta que sejais jovens para que eu vos ame muito.",prayer:"São João Bosco, protegei nossas crianças e jovens e conservai em mim a alegria cristã em 2027. Amém."},
  {name:"Santa Faustina Kowalska",category:"Divina Misericórdia",bio:"Religiosa polonesa escolhida por Jesus para difundir ao mundo a devoção à Divina Misericórdia, lembrando que o amor de Deus é sempre maior que o pecado.",intention:"Pela confiança plena na misericórdia de Deus.",verse:"Lc 6,36",quote:"Jesus, eu confio em Vós!",prayer:"Santa Faustina, gravai em meu coração a confiança serena na Divina Misericórdia durante todo o ano de 2027. Amém."},
  {name:"Santa Mônica",category:"Oração pela Família",bio:"Mãe de Santo Agostinho, rezou e chorou durante anos pela conversão do filho e do esposo, sendo modelo de paciência e perseverança materna.",intention:"Pelos pais e mães que rezam pela conversão de seus filhos.",verse:"Lc 18,1",quote:"Um filho de tantas lágrimas não pode se perder.",prayer:"Santa Mônica, dai-me firmeza e paciência para rezar sem desanimar por minha família em 2027. Amém."},
  {name:"Santo Agostinho",category:"Sabedoria e Conversão",bio:"Após uma juventude inquieta em busca da verdade, converteu-se pela graça de Deus e pelas orações de sua mãe. Tornou-se bispo e um dos maiores Doutores da Igreja.",intention:"Pela sabedoria e pelo encontro verdadeiro com Deus.",verse:"Sl 42,2",quote:"Tarde te amei, ó Beleza tão antiga e tão nova! Nosso coração está inquieto enquanto não repousar em Ti.",prayer:"Santo Agostinho, ajudai-me a buscar em Deus o verdadeiro descanso da minha alma em 2027. Amém."},
  {name:"São Tomás de Aquino",category:"Fé e Razão",bio:"Frade dominicano e grande teólogo que mostrou a harmonia entre inteligência humana e fé cristã, deixando obras imortais para a Igreja.",intention:"Pelos estudantes, professores e por sabedoria nas escolhas.",verse:"Sb 7,7",quote:"Concede-me, Senhor, a graça de compreender o que devo crer.",prayer:"São Tomás de Aquino, iluminai minha mente em 2027 para unir sabedoria, estudo e humildade. Amém."},
  {name:"São Jorge",category:"Coragem Cristã",bio:"Mártir dos primeiros séculos que não recuou diante da tortura para defender sua fé em Jesus Cristo. Tornou-se símbolo universal de coragem contra o mal.",intention:"Pela força e coragem diante das batalhas da vida.",verse:"Ef 6,11",quote:"A vitória pertence àqueles que permanecem fiéis ao Senhor.",prayer:"São Jorge, fortalecei meu espírito em 2027 para vencer o desânimo e caminhar na justiça. Amém."},
  {name:"Nossa Senhora de Fátima",category:"Oração e Paz",bio:"Em 1917, em Portugal, a Virgem Maria apareceu aos três pastorinhos pedindo oração do Terço, conversão e paz para o mundo.",intention:"Pela paz mundial e pela conversão dos corações.",verse:"Lc 1,46",quote:"Por fim, o meu Imaculado Coração triunfará!",prayer:"Nossa Senhora de Fátima, acolhei minhas orações em 2027 e trazei paz às famílias e às nações. Amém."},
  {name:"Nossa Senhora do Carmo",category:"Proteção e Oração",bio:"Venerada sob o título do Monte Carmelo, é sinal do cuidado contínuo de Maria através do Escapulário e da perseverança na vida de oração.",intention:"Pela perseverança na fé e proteção no lar.",verse:"Lc 1,48",quote:"O Senhor fez em mim maravilhas; Santo é o Seu nome.",prayer:"Nossa Senhora do Carmo, guardai-me sob a sombra do vosso escapulário em cada dia de 2027. Amém."},
  {name:"Santa Edwiges",category:"Providência",bio:"Duquesa da Silésia que usou sua fortuna para ajudar pobres, doentes e pessoas presas por dívidas, vivendo com grande desprendimento.",intention:"Por quem enfrenta dificuldades financeiras e busca reequilíbrio.",verse:"Mt 6,25",quote:"A verdadeira riqueza é aquela que partilhamos com os necessitados.",prayer:"Santa Edwiges, ajudai a mim e às famílias em necessidade a encontrar caminhos de equilíbrio e paz em 2027. Amém."},
  {name:"São Frei Galvão",category:"Santidade Brasileira",bio:"Primeiro santo nascido no Brasil, frade franciscano conhecido pela caridade, humildade, oração pelos enfermos e construção do Mosteiro da Luz em São Paulo.",intention:"Pela saúde das famílias e pela paz no Brasil.",verse:"Mt 25,40",quote:"O que fizermos com fé e humildade nunca fica sem resposta de Deus.",prayer:"São Frei Galvão, intercedei por minha saúde e pela paz em minha casa durante todo o ano de 2027. Amém."}
];

const ALL_SAINTS = [...FEATURED_SAINTS, ...OTHER_SAINTS].map(s => ({
  ...s,
  slug: slugify(s.name)
}));

const verseNotes = {
  "Gl 5,1": "Foi para a liberdade que Cristo nos libertou.",
  "Mt 25,40": "Todas as vezes que fizestes isso a um destes meus irmãos mais pequeninos, foi a mim que o fizestes.",
  "Cl 3,23": "Tudo o que fizerdes, fazei-o de coração, como para o Senhor.",
  "Cl 3,14": "Acima de tudo, porém, revesti-vos da caridade, que é o vínculo da perfeição.",
  "Jo 15,4": "Permanecei em mim, e eu permanecerei em vós.",
  "Lc 1,45": "Bem-aventurada aquela que acreditou, porque se cumprirá o que lhe foi dito da parte do Senhor.",
  "Mt 11,29": "Aprendei de mim, que sou manso e humilde de coração.",
  "Mt 6,33": "Buscai primeiro o Reino de Deus e a sua justiça, e todas estas coisas vos serão acrescentadas.",
  "Sl 91,2": "Tu és meu refúgio e minha fortaleza, meu Deus, em quem confio.",
  "Jo 6,35": "Eu sou o pão da vida. Quem vem a mim nunca mais terá fome.",
  "Jo 14,27": "Deixo-vos a paz, a minha paz vos dou.",
  "Lc 1,28": "Alegra-te, cheia de graça, o Senhor está contigo!",
  "Mt 25,35": "Eu estava com fome, e me destes de comer; estava com sede, e me destes de beber.",
  "Mt 5,9": "Bem-aventurados os que promovem a paz, porque serão chamados filhos de Deus.",
  "1Cor 13,13": "Agora, portanto, permanecem a fé, a esperança e a caridade. A maior delas, porém, é a caridade.",
  "Mt 1,24": "José fez conforme o anjo do Senhor lhe havia ordenado.",
  "Lc 1,38": "Eis aqui a serva do Senhor; faça-se em mim segundo a tua palavra.",
  "Lc 1,37": "Para Deus, com efeito, nada é impossível.",
  "Sl 34,18": "O Senhor está perto dos que têm o coração ferido.",
  "Jo 8,12": "Eu sou a luz do mundo. Quem me segue não caminhará nas trevas.",
  "Mt 10,22": "Aquele que perseverar até o fim será salvo.",
  "Sl 150,6": "Todo ser que respira louve o Senhor!",
  "Lc 22,32": "Eu roguei por ti, para que a tua fé não desfaleça.",
  "Fl 4,13": "Tudo posso naquele que me fortalece.",
  "Jo 3,30": "Importa que Ele cresça e que eu diminua.",
  "Rm 12,12": "Alegrai-vos na esperança, sede pacientes na tribulação e perseverai na oração.",
  "Dn 12,1": "Naquele tempo, levantar-se-á Miguel, o grande príncipe que defende o teu povo.",
  "Tb 12,15": "Eu sou Rafael, um dos sete anjos que assistem diante da glória do Senhor.",
  "Pr 22,6": "Ensina à criança o caminho que ela deve seguir.",
  "Lc 6,36": "Sede misericordiosos, como também vosso Pai é misericordioso.",
  "Lc 18,1": "É necessário orar sempre e nunca desanimar.",
  "Sl 42,2": "Minha alma tem sede de Deus, do Deus vivo.",
  "Sb 7,7": "Orei, e foi-me dada a prudência; invoquei, e veio a mim o espírito de sabedoria.",
  "Ef 6,11": "Revesti-vos de toda a armadura de Deus.",
  "Lc 1,46": "A minha alma engrandece ao Senhor.",
  "Lc 1,48": "O Senhor olhou para a humildade de sua serva.",
  "Mt 6,25": "Não vos preocupeis com a vossa vida; vosso Pai celeste sabe do que precisais."
};

const $ = id => document.getElementById(id);
let current = null;

$("catalogHint").textContent = `São ${ALL_SAINTS.length} santos e santas com história, frase marcante e oração · Sem cadastro.`;

// Sorteio ponderado (os santos em destaque têm 4x mais chance de sair)
function pickWeightedSaint() {
  const pool = [];
  for (const saint of ALL_SAINTS) {
    const w = saint.weight || 1;
    for (let i = 0; i < w; i++) pool.push(saint);
  }
  let chosen = pool[Math.floor(Math.random() * pool.length)];
  if (current && ALL_SAINTS.length > 1) {
    let tries = 0;
    while (chosen.slug === current.slug && tries < 20) {
      chosen = pool[Math.floor(Math.random() * pool.length)];
      tries++;
    }
  }
  return chosen;
}

function basePageUrl() {
  return location.origin + location.pathname;
}

function shareUrlFor(saint) {
  return `${basePageUrl()}?santo=${encodeURIComponent(saint.slug)}`;
}

function showSaint(saint, updateUrl = true) {
  current = saint;
  $("saintCategory").textContent = saint.category;
  $("saintName").textContent = saint.name;
  $("saintQuote").textContent = `“${saint.quote}”`;
  $("saintBio").textContent = saint.bio;
  $("saintIntention").textContent = saint.intention;
  $("saintVerse").textContent = saint.verse;
  $("verseText").textContent = verseNotes[saint.verse] || "Leia esta passagem na Bíblia e guarde sua mensagem no coração.";
  $("saintPrayer").textContent = saint.prayer;

  $("result").classList.add("show");
  if (updateUrl && history.replaceState) {
    history.replaceState(null, "", `?santo=${encodeURIComponent(saint.slug)}`);
  }
  setTimeout(() => $("result").scrollIntoView({ behavior: "smooth", block: "start" }), 120);
}

function draw() {
  showSaint(pickWeightedSaint());
}

function prayerMessage() {
  return `✦ SEU SANTO PARA 2027 ✦\n${current.name}\n\n“${current.quote}”\n\nHISTÓRIA\n${current.bio}\n\nINTENÇÃO PARA 2027\n${current.intention}\n\nPALAVRA PARA MEDITAR: ${current.verse}\n${verseNotes[current.verse] || ""}\n\nORAÇÃO\n${current.prayer}\n\nParóquia São Sebastião – Diocese de Petrópolis`;
}

$("drawBtn").addEventListener("click", draw);
$("againBtn").addEventListener("click", draw);
$("printBtn").addEventListener("click", () => window.print());

$("copyBtn").addEventListener("click", async () => {
  if (!current) return;
  try {
    await navigator.clipboard.writeText(prayerMessage());
    $("copyBtn").textContent = "✓ Oração copiada";
    setTimeout(() => $("copyBtn").textContent = "Copiar oração", 1800);
  } catch {
    alert(prayerMessage());
  }
});

$("shareBtn").addEventListener("click", async () => {
  if (!current) return;
  const url = shareUrlFor(current);
  if (navigator.share) {
    try {
      await navigator.share({ title: `Meu santo para 2027: ${current.name}`, text: prayerMessage(), url });
      return;
    } catch {}
  }
  try {
    await navigator.clipboard.writeText(url);
    $("shareBtn").textContent = "✓ Link copiado";
    setTimeout(() => $("shareBtn").textContent = "↗ Compartilhar link", 1800);
  } catch {
    alert(url);
  }
});

const qrDialog = $("qrDialog");
$("qrBtn").addEventListener("click", () => {
  $("qrImg").src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(basePageUrl())}`;
  qrDialog.showModal();
});
$("closeQrBtn").addEventListener("click", () => qrDialog.close());

const paramSlug = new URLSearchParams(location.search).get("santo");
if (paramSlug) {
  const found = ALL_SAINTS.find(s => s.slug === paramSlug);
  if (found) showSaint(found, false);
}
