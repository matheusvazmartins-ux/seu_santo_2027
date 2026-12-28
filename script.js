const EXTRA_SAINTS = [
  {name:"Nossa Senhora das Graças",category:"Devoção Mariana",bio:"Virgem Maria que derrama graças sobre os que recorrem à sua intercessão com confiança.",intention:"Pela confiança filial em Maria e pelas famílias.",verse:"Lc 1,28"},
  {name:"São Bento de Núrsia",category:"Vida Monástica",bio:"Pai do monaquismo ocidental, ensinou o equilíbrio entre oração e trabalho.",intention:"Pela paz no lar e discernimento.",verse:"Sl 91,2"},
  {name:"Santa Catarina de Alexandria",category:"Sabedoria e Fé",bio:"Mártir conhecida pela firmeza intelectual e fidelidade a Cristo.",intention:"Por estudantes e defensores da verdade.",verse:"1Pd 3,15"},
  {name:"São Frei Galvão",category:"Santidade Brasileira",bio:"Primeiro santo nascido no Brasil, frade franciscano de vida humilde e caridosa.",intention:"Pela saúde das famílias e pelos enfermos.",verse:"Mt 25,40"},
  {name:"Bem-aventurada Lindalva Justo de Oliveira",category:"Juventude e Serviço",bio:"Jovem consagrada que testemunhou o amor a Deus no cuidado aos idosos.",intention:"Pela juventude e pela vocação ao serviço.",verse:"Jo 15,13"},
  {name:"São João Evangelista",category:"Discipulado",bio:"O discípulo amado que guardou os ensinamentos do amor fraterno.",intention:"Pela unidade e pelo amor na comunidade.",verse:"Jo 13,34"},
  {name:"Santa Joana d'Arc",category:"Coragem",bio:"Jovem de fé simples e corajosa diante de grandes provações.",intention:"Por coragem para fazer o bem.",verse:"Js 1,9"},
  {name:"São José Moscati",category:"Medicina e Fé",bio:"Médico e professor que uniu ciência, humildade e compaixão pelos pobres.",intention:"Pelos médicos, pacientes e hospitais.",verse:"Mt 25,36"},
  {name:"Santa Marta",category:"Hospitalidade",bio:"Amiga de Jesus, exemplo de acolhida, fé confiante e serviço.",intention:"Por quem acolhe e serve na paróquia.",verse:"Lc 10,38"},
  {name:"São Martinho de Tours",category:"Partilha",bio:"Soldado que partilhou seu manto com um mendigo e tornou-se bispo.",intention:"Pela generosidade e justiça social.",verse:"Lc 6,38"},
  {name:"Nossa Senhora do Perpétuo Socorro",category:"Amparo",bio:"Ícone mariano que recorda o auxílio constante de Deus nas tempestades.",intention:"Por quem atravessa momentos de aflição.",verse:"Sl 46,10"},
  {name:"São Francisco de Sales",category:"Mansidão",bio:"Bispo que ensinou a santidade no dia a dia com doçura e paciência.",intention:"Por paciência, diálogo e mansidão.",verse:"Mt 11,29"}
];

const BASE_SAINTS = [{"name":"Santo Antônio de Pádua","bio":"Franciscano conhecido pela pregação e pelo amor aos pobres.","intention":"Pela generosidade e pelo pão de cada dia.","verse":"Mt 6,33"},{"name":"São Francisco de Assis","bio":"Renunciou às riquezas para viver o Evangelho na simplicidade e na paz.","intention":"Pelo cuidado com a criação e pelos que mais precisam.","verse":"Mt 5,9"},{"name":"Santa Teresinha do Menino Jesus","bio":"Carmelita que ensinou o caminho da santidade nas pequenas coisas, com amor.","intention":"Pela confiança em Deus nas pequenas tarefas.","verse":"1Cor 13,13"},{"name":"São José","bio":"Esposo de Maria e guardião de Jesus, exemplo de silêncio, trabalho e fidelidade.","intention":"Pelas famílias, pelos trabalhadores e por quem busca emprego.","verse":"Mt 1,24"},{"name":"Nossa Senhora Aparecida","bio":"Mãe de Jesus e Padroeira do Brasil, sinal de esperança e amparo maternal.","intention":"Pelo Brasil, pela paz e pelas famílias.","verse":"Lc 1,38"},{"name":"Santa Rita de Cássia","bio":"Religiosa agostiniana, lembrada pela perseverança, oração e reconciliação.","intention":"Pelas causas difíceis e pela reconciliação familiar.","verse":"Lc 1,37"},{"name":"São Padre Pio","bio":"Frade capuchinho dedicado à oração, à confissão e ao cuidado das pessoas.","intention":"Pelos enfermos e por quem precisa de consolo.","verse":"Sl 34,18"},{"name":"Santa Dulce dos Pobres","bio":"Religiosa brasileira que dedicou a vida aos pobres e enfermos.","intention":"Pelos pobres, enfermos e profissionais da saúde.","verse":"Mt 25,40"},{"name":"São João Paulo II","bio":"Papa que anunciou o Evangelho com coragem e convidou o mundo a abrir as portas a Cristo.","intention":"Pelos jovens, pela Igreja e pela paz entre os povos.","verse":"Jo 14,27"},{"name":"Santa Teresa de Calcutá","bio":"Missionária que serviu Jesus nos mais pobres, com ternura e dedicação.","intention":"Pelos que vivem na solidão e no abandono.","verse":"Mt 25,35"},{"name":"São Bento","bio":"Abade que inspirou a vida monástica com oração, trabalho e discernimento.","intention":"Pela proteção das famílias e pela perseverança na fé.","verse":"Sl 91,2"},{"name":"Santa Clara de Assis","bio":"Discípula de São Francisco, viveu na simplicidade, oração e confiança em Deus.","intention":"Pela luz de Cristo em nossas escolhas.","verse":"Jo 8,12"},{"name":"São Sebastião","bio":"Mártir que permaneceu fiel a Cristo mesmo diante da perseguição.","intention":"Pela coragem na fé e pela proteção da comunidade.","verse":"Mt 10,22"},{"name":"Santa Cecília","bio":"Virgem e mártir, venerada como padroeira dos músicos e da música sacra.","intention":"Pelos músicos e por todos que anunciam a fé pela arte.","verse":"Sl 150,6"},{"name":"São Pedro","bio":"Apóstolo escolhido por Jesus para fortalecer os irmãos na fé.","intention":"Pelo Papa, pelos pastores e pela unidade da Igreja.","verse":"Lc 22,32"},{"name":"São Paulo Apóstolo","bio":"De perseguidor tornou-se missionário incansável do Evangelho.","intention":"Pela conversão do coração e pelo anúncio da Boa-Nova.","verse":"Fl 4,13"},{"name":"São João Batista","bio":"Profeta que preparou os caminhos do Senhor e apontou para Jesus.","intention":"Pela humildade e pela fidelidade à verdade.","verse":"Jo 3,30"},{"name":"São Lucas","bio":"Evangelista que anunciou a misericórdia de Deus e a vida de Jesus.","intention":"Pelos médicos, cuidadores e comunicadores.","verse":"Lc 1,37"},{"name":"São Marcos Evangelista","bio":"Evangelista que transmitiu a Boa-Nova de Jesus à comunidade cristã.","intention":"Pelo ardor missionário e pela evangelização.","verse":"Mc 16,15"},{"name":"São Mateus","bio":"Apóstolo e evangelista que deixou tudo para seguir Jesus.","intention":"Pelas pessoas que buscam um novo começo.","verse":"Mt 9,9"},{"name":"Santa Maria Madalena","bio":"Discípula de Jesus e primeira testemunha da Ressurreição junto ao sepulcro.","intention":"Pela esperança e pela fidelidade a Cristo.","verse":"Jo 20,18"},{"name":"Santo Agostinho","bio":"Bispo e doutor da Igreja, convertido após uma longa busca pela verdade.","intention":"Pela sabedoria e pela conversão sincera.","verse":"Sl 42,2"},{"name":"Santa Mônica","bio":"Mãe de Santo Agostinho, perseverou na oração por sua família.","intention":"Pelos pais que rezam por seus filhos.","verse":"Lc 18,1"},{"name":"São Tomás de Aquino","bio":"Doutor da Igreja que uniu fé, razão e amor à verdade.","intention":"Pelos estudantes, professores e pesquisadores.","verse":"Sb 7,7"},{"name":"Santa Catarina de Sena","bio":"Doutora da Igreja, testemunhou a fé com coragem, oração e serviço.","intention":"Pela unidade da Igreja e pela paz.","verse":"Ef 4,3"},{"name":"São Domingos de Gusmão","bio":"Fundador dos dominicanos, dedicou-se à pregação e à oração.","intention":"Pelos missionários e pregadores do Evangelho.","verse":"Rm 10,15"},{"name":"São Francisco Xavier","bio":"Missionário jesuíta que levou o Evangelho a muitos povos.","intention":"Pelos missionários e pelas comunidades distantes.","verse":"Is 52,7"},{"name":"Santo Inácio de Loyola","bio":"Fundador dos jesuítas, ensinou a buscar e encontrar Deus em todas as coisas.","intention":"Pelo discernimento e pelas decisões importantes.","verse":"Rm 12,2"},{"name":"São João Bosco","bio":"Sacerdote que dedicou sua vida à educação e à evangelização dos jovens.","intention":"Pelos jovens, educadores e famílias.","verse":"Pr 22,6"},{"name":"Santa Gianna Beretta Molla","bio":"Médica e mãe, testemunhou o amor à vida e à família.","intention":"Pela defesa da vida e pelas mães.","verse":"Jo 10,10"},{"name":"São Maximiliano Kolbe","bio":"Franciscano que ofereceu a própria vida por um pai de família em Auschwitz.","intention":"Pela caridade, coragem e amor ao próximo.","verse":"Jo 15,13"},{"name":"Santa Josefina Bakhita","bio":"Religiosa sudanesa que encontrou em Deus a liberdade e a dignidade.","intention":"Pelas vítimas da violência e por quem busca liberdade.","verse":"Gl 5,1"},{"name":"São Carlo Acutis","bio":"Jovem apaixonado pela Eucaristia, usou a tecnologia para evangelizar.","intention":"Pelos jovens e pelo bom uso da internet.","verse":"Jo 6,35"},{"name":"São Pier Giorgio Frassati","bio":"Jovem leigo que uniu alegria, amizade, oração e serviço aos pobres.","intention":"Pelos jovens e pelos que vivem a caridade.","verse":"Mt 5,16"},{"name":"Santa Isabel da Hungria","bio":"Princesa que dedicou seus bens e sua vida aos pobres e doentes.","intention":"Pelos necessitados e por quem partilha seus bens.","verse":"Lc 6,38"},{"name":"São Vicente de Paulo","bio":"Sacerdote que organizou o serviço aos pobres e enfermos.","intention":"Pelas obras de caridade e pelos voluntários.","verse":"1Jo 3,18"},{"name":"Santa Luísa de Marillac","bio":"Co-fundadora das Filhas da Caridade, serviu os pobres com organização e ternura.","intention":"Pelos cuidadores e servidores da caridade.","verse":"Cl 3,23"},{"name":"São Oscar Romero","bio":"Arcebispo que defendeu a dignidade humana e a justiça, permanecendo fiel ao Evangelho.","intention":"Pelos que sofrem injustiça e pelos defensores da paz.","verse":"Is 1,17"},{"name":"São José de Anchieta","bio":"Missionário jesuíta que anunciou o Evangelho no Brasil e dedicou-se à educação.","intention":"Pelos educadores e pela missão no Brasil.","verse":"Mc 16,15"},{"name":"Santa Paulina do Coração Agonizante de Jesus","bio":"Religiosa que serviu os pobres e enfermos com humildade no Brasil.","intention":"Pelos doentes e pelas pessoas que cuidam deles.","verse":"Mt 11,28"},{"name":"São Roque","bio":"Peregrino que cuidou dos doentes durante epidemias.","intention":"Pelos enfermos e por quem trabalha no cuidado da saúde.","verse":"Mt 10,8"},{"name":"Santa Edwiges","bio":"Dedicou-se aos pobres e ajudou pessoas endividadas e necessitadas.","intention":"Por quem enfrenta dificuldades financeiras.","verse":"Mt 6,25"},{"name":"São Lourenço","bio":"Diácono e mártir que serviu os pobres, a quem chamava de tesouro da Igreja.","intention":"Pelos diáconos e pelo serviço aos pobres.","verse":"At 20,35"},{"name":"Santa Inês","bio":"Jovem mártir que permaneceu firme em sua fé e consagração a Cristo.","intention":"Pelos adolescentes e jovens que enfrentam desafios.","verse":"1Tm 4,12"},{"name":"São Jorge","bio":"Mártir venerado pela coragem e fidelidade a Cristo.","intention":"Pela coragem diante das dificuldades e pelo bem.","verse":"Ef 6,11"},{"name":"São Miguel Arcanjo","bio":"Arcanjo que, na tradição bíblica, defende o povo de Deus contra o mal.","intention":"Pela proteção espiritual e pela paz.","verse":"Dn 12,1"},{"name":"São Gabriel Arcanjo","bio":"Mensageiro de Deus que anunciou a Maria o nascimento de Jesus.","intention":"Pela escuta da Palavra e pela disponibilidade a Deus.","verse":"Lc 1,38"},{"name":"São Rafael Arcanjo","bio":"Arcanjo associado à cura e à proteção na caminhada de Tobias.","intention":"Pelos viajantes e por quem precisa de cura.","verse":"Tb 12,15"},{"name":"Santa Ana","bio":"Mãe de Maria, venerada como exemplo de fé e cuidado familiar.","intention":"Pelos avós e pelas famílias.","verse":"Sl 128,1"},{"name":"São Joaquim","bio":"Pai de Maria, lembrado pela tradição como homem justo e fiel.","intention":"Pelos pais e avós, para que transmitam a fé.","verse":"Dt 6,6-7"},{"name":"Nossa Senhora de Fátima","bio":"Maria que, em Fátima, chamou à oração, à conversão e à paz.","intention":"Pela paz no mundo e pela conversão dos corações.","verse":"Lc 1,46"},{"name":"Nossa Senhora de Lourdes","bio":"Maria que se manifestou a Bernadette, tornando Lourdes lugar de oração e esperança.","intention":"Pelos enfermos e por quem peregrina em busca de esperança.","verse":"Lc 1,45"},{"name":"Nossa Senhora do Carmo","bio":"Maria venerada sob o título do Carmo, sinal de proteção e vida de oração.","intention":"Pela perseverança na oração e pela proteção das famílias.","verse":"Lc 1,48"},{"name":"Nossa Senhora das Dores","bio":"Maria que permaneceu junto à cruz, unida ao sofrimento de seu Filho.","intention":"Por quem sofre e por quem perdeu alguém querido.","verse":"Jo 19,25"},{"name":"São Luís Gonzaga","bio":"Jovem jesuíta que serviu os doentes com generosidade e pureza de coração.","intention":"Pelos jovens e por quem serve os enfermos.","verse":"Mt 5,8"},{"name":"São Tarcísio","bio":"Jovem mártir lembrado por sua devoção à Eucaristia.","intention":"Pelas crianças, coroinhas e ministros da Eucaristia.","verse":"Jo 6,51"},{"name":"São João Maria Vianney","bio":"Cura d'Ars, sacerdote conhecido pela oração e dedicação ao sacramento da Reconciliação.","intention":"Pelos sacerdotes e pelas vocações.","verse":"Jo 20,23"},{"name":"Santa Faustina Kowalska","bio":"Religiosa que difundiu a mensagem da confiança na misericórdia divina.","intention":"Pela confiança na misericórdia de Deus.","verse":"Lc 6,36"},{"name":"São João da Cruz","bio":"Carmelita e doutor da Igreja, mestre da vida espiritual e da união com Deus.","intention":"Pela profundidade da oração e pela confiança.","verse":"Sl 63,2"},{"name":"Santa Teresa de Ávila","bio":"Doutora da Igreja que ensinou a amizade com Deus na oração.","intention":"Pela vida de oração e pelo fortalecimento da fé.","verse":"Jo 15,4"},{"name":"São Filipe Néri","bio":"Sacerdote conhecido pela alegria, humildade e dedicação aos jovens.","intention":"Pela alegria cristã e pela unidade comunitária.","verse":"Fl 4,4"},{"name":"São Camilo de Léllis","bio":"Fundador dos camilianos, dedicou-se ao cuidado dos enfermos.","intention":"Pelos profissionais da saúde e pelos hospitais.","verse":"Mt 25,36"},{"name":"São Martinho de Lima","bio":"Religioso dominicano que serviu os pobres e cuidou dos doentes.","intention":"Pela humildade e pelo respeito a todas as pessoas.","verse":"Lc 10,27"},{"name":"Santa Brígida da Suécia","bio":"Mãe e religiosa, dedicou-se à oração e à renovação da vida cristã.","intention":"Pelas famílias e pela unidade dos cristãos.","verse":"Ef 4,3"},{"name":"São Pio X","bio":"Papa que promoveu a vida eucarística e a formação cristã.","intention":"Pela catequese e pela participação na Eucaristia.","verse":"Jo 6,56"},{"name":"São João XXIII","bio":"Papa que convocou o Concílio Vaticano II e incentivou a paz e o diálogo.","intention":"Pelo diálogo, pela paz e pela renovação da Igreja.","verse":"Jo 13,34"},{"name":"São Paulo VI","bio":"Papa que conduziu a Igreja em tempos de renovação e diálogo missionário.","intention":"Pela missão evangelizadora e pela unidade da Igreja.","verse":"Jo 17,21"},{"name":"São João Henrique Newman","bio":"Cardeal e doutor da Igreja, buscou a verdade com consciência e fé.","intention":"Pela busca sincera da verdade.","verse":"Jo 8,32"},{"name":"São André","bio":"Apóstolo que levou seu irmão Pedro até Jesus.","intention":"Pelas vocações e por quem aproxima pessoas de Cristo.","verse":"Jo 1,41"},{"name":"São Tiago Maior","bio":"Apóstolo de Jesus, testemunha da fé até o martírio.","intention":"Pela coragem de seguir Jesus com fidelidade.","verse":"Lc 9,23"},{"name":"São Filipe Apóstolo","bio":"Discípulo que convidou Natanael a conhecer Jesus.","intention":"Pelo espírito missionário e pela amizade.","verse":"Jo 1,46"},{"name":"São Bartolomeu","bio":"Apóstolo lembrado por sua sinceridade e fidelidade a Cristo.","intention":"Pela verdade e pela coerência de vida.","verse":"Jo 1,47"},{"name":"São Tomé Apóstolo","bio":"Apóstolo que professou sua fé no Cristo ressuscitado.","intention":"Por quem procura respostas e deseja fortalecer a fé.","verse":"Jo 20,28"},{"name":"São Judas Tadeu","bio":"Apóstolo venerado como intercessor nas causas difíceis.","intention":"Pela esperança nas situações que parecem impossíveis.","verse":"Rm 12,12"},{"name":"São Simão Apóstolo","bio":"Apóstolo chamado por Jesus para fazer parte dos Doze.","intention":"Pela fidelidade à missão recebida de Deus.","verse":"1Cor 15,58"},{"name":"São Matias Apóstolo","bio":"Escolhido para integrar o grupo dos Doze após a Ressurreição.","intention":"Pela perseverança e disponibilidade ao chamado de Deus.","verse":"At 1,26"},{"name":"Santo Estevão","bio":"Primeiro mártir cristão, testemunhou Jesus com coragem e perdão.","intention":"Pelos que são perseguidos por causa da fé.","verse":"At 7,60"},{"name":"São Barnabé","bio":"Missionário que encorajou a comunidade e apoiou a missão de Paulo.","intention":"Pelos animadores de comunidade e missionários.","verse":"At 11,23"},{"name":"São Policarpo","bio":"Bispo e mártir dos primeiros séculos, fiel a Cristo até o fim.","intention":"Pela firmeza da fé em tempos difíceis.","verse":"Ap 2,10"},{"name":"Santo Inácio de Antioquia","bio":"Bispo e mártir que testemunhou seu amor a Cristo e à Igreja.","intention":"Pela unidade das comunidades cristãs.","verse":"Ef 4,4"},{"name":"São Justino","bio":"Filósofo e mártir que defendeu a fé cristã com inteligência e coragem.","intention":"Pelo diálogo entre fé, cultura e razão.","verse":"1Pd 3,15"},{"name":"Santo Irineu de Lyon","bio":"Bispo e doutor da Igreja que defendeu a fé apostólica.","intention":"Pela unidade e pela fidelidade ao Evangelho.","verse":"2Ts 2,15"},{"name":"São Bento José Labre","bio":"Peregrino que viveu na pobreza e na confiança na providência divina.","intention":"Pelos moradores de rua e pelos marginalizados.","verse":"Mt 5,3"},{"name":"Santa Catarina Labouré","bio":"Religiosa que recebeu a missão de difundir a Medalha Milagrosa.","intention":"Pela confiança em Maria e pela caridade.","verse":"Lc 1,49"},{"name":"São André Bessette","bio":"Irmão religioso conhecido pela humildade e devoção a São José.","intention":"Pelos humildes e pelos que buscam consolo.","verse":"Mt 11,29"},{"name":"Santa Bernadette Soubirous","bio":"Jovem que testemunhou as aparições de Nossa Senhora em Lourdes.","intention":"Pela simplicidade, humildade e confiança em Deus.","verse":"Mt 5,8"},{"name":"São Charbel Makhlouf","bio":"Monge maronita que viveu em oração, silêncio e contemplação.","intention":"Pela paz interior e pela vida de oração.","verse":"Sl 46,11"},{"name":"Santa Teresa Benedita da Cruz (Edith Stein)","bio":"Filósofa e carmelita que testemunhou a fé até o martírio.","intention":"Pelos que buscam a verdade e pela paz entre os povos.","verse":"Jo 14,6"},{"name":"São Nuno de Santa Maria","bio":"Militar português que se tornou carmelita e viveu com humildade.","intention":"Pela conversão e pelo uso da vida a serviço do bem.","verse":"Mt 20,26"},{"name":"Santa Isabel de Portugal","bio":"Rainha que trabalhou pela paz e cuidou dos pobres.","intention":"Pela reconciliação e pela paz nas famílias.","verse":"Mt 5,9"},{"name":"São Geraldo Majella","bio":"Irmão redentorista conhecido pela simplicidade e serviço aos necessitados.","intention":"Pelas mães, gestantes e crianças.","verse":"Sl 127,3"},{"name":"Santa Maria Goretti","bio":"Jovem mártir que testemunhou o perdão e a dignidade humana.","intention":"Pelos jovens e por quem sofreu violência.","verse":"Mt 5,7"},{"name":"São Domingos Sávio","bio":"Adolescente aluno de Dom Bosco, exemplo de alegria e vida cristã.","intention":"Pelas crianças e adolescentes na caminhada da fé.","verse":"1Tm 4,12"},{"name":"Santa Rosa de Lima","bio":"Primeira santa canonizada das Américas, viveu em oração e caridade.","intention":"Pela América Latina e pelos que vivem com simplicidade.","verse":"Mt 6,6"},{"name":"São Cristóvão","bio":"Santo popularmente invocado como protetor dos viajantes.","intention":"Pelos motoristas, viajantes e por todos nas estradas.","verse":"Sl 121,8"},{"name":"São Floriano","bio":"Mártir venerado como protetor contra incêndios e padroeiro dos bombeiros.","intention":"Pelos bombeiros e por quem arrisca a vida para salvar.","verse":"Jo 15,13"},{"name":"Santa Bárbara","bio":"Virgem e mártir, testemunhou sua fé em Cristo diante da perseguição.","intention":"Pela coragem e proteção nas adversidades.","verse":"Sl 18,3"},{"name":"São Brás","bio":"Bispo e mártir venerado como intercessor nas enfermidades da garganta.","intention":"Pelos enfermos e por quem precisa de alívio.","verse":"Sl 103,3"},{"name":"São Nicolau","bio":"Bispo conhecido pela generosidade e cuidado com os necessitados.","intention":"Pela partilha, pelas crianças e pelas famílias.","verse":"At 20,35"},{"name":"São Patrício","bio":"Missionário que anunciou o Evangelho na Irlanda.","intention":"Pelos missionários e pela evangelização dos povos.","verse":"Mt 28,19"}];

const slugify = str => str.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");

const SAINTS = [...BASE_SAINTS, ...EXTRA_SAINTS].map(s => ({
  ...s,
  slug: slugify(s.name),
  category: s.category || "Intercessor para 2027"
}));

const verseNotes = {
  "Mt 6,33":"Buscai primeiro o Reino de Deus e a sua justiça.",
  "Mt 5,9":"Bem-aventurados os que promovem a paz, porque serão chamados filhos de Deus.",
  "1Cor 13,13":"Agora, portanto, permanecem a fé, a esperança e a caridade. A maior delas, porém, é a caridade.",
  "Mt 1,24":"José fez conforme o anjo do Senhor lhe havia ordenado.",
  "Lc 1,38":"Eis aqui a serva do Senhor; faça-se em mim segundo a tua palavra.",
  "Lc 1,37":"Para Deus, com efeito, nada é impossível.",
  "Sl 34,18":"O Senhor está perto dos que têm o coração ferido.",
  "Mt 25,40":"Todas as vezes que fizestes isso a um destes meus irmãos mais pequeninos, foi a mim que o fizestes.",
  "Jo 14,27":"Deixo-vos a paz, a minha paz vos dou.",
  "Mt 25,35":"Eu estava com fome, e me destes de comer; estava com sede, e me destes de beber.",
  "Sl 91,2":"Tu és meu refúgio e minha fortaleza, meu Deus, em quem confio.",
  "Jo 8,12":"Eu sou a luz do mundo. Quem me segue não caminhará nas trevas.",
  "Mt 10,22":"Aquele que perseverar até o fim será salvo.",
  "Sl 150,6":"Todo ser que respira louve o Senhor!",
  "Jo 6,35":"Eu sou o pão da vida. Quem vem a mim nunca mais terá fome.",
  "Fl 4,13":"Tudo posso naquele que me fortalece.",
  "Jo 20,18":"Maria Madalena foi anunciar aos discípulos: Eu vi o Senhor!",
  "Sl 42,2":"Minha alma tem sede de Deus, do Deus vivo.",
  "Pr 22,6":"Ensina à criança o caminho que ela deve seguir.",
  "Jo 15,13":"Ninguém tem maior amor do que aquele que dá a vida por seus amigos.",
  "Gl 5,1":"Foi para a liberdade que Cristo nos libertou.",
  "Jo 6,51":"Eu sou o pão vivo que desceu do céu.",
  "1Tm 4,12":"Sê para os fiéis um modelo na palavra, na conduta, no amor, na fé e na pureza.",
  "Mt 5,16":"Brilhe a vossa luz diante dos homens.",
  "Mt 11,28":"Vinde a mim, todos vós que estais cansados e carregados de fardos, e eu vos darei descanso.",
  "At 20,35":"Há mais felicidade em dar do que em receber.",
  "Is 1,17":"Aprendei a fazer o bem, procurai o direito.",
  "Jo 10,10":"Eu vim para que tenham vida e a tenham em abundância.",
  "Mt 10,8":"De graça recebestes, de graça dai.",
  "Sl 103,3":"É ele quem perdoa todas as tuas culpas e cura todas as tuas enfermidades.",
  "At 7,60":"Senhor, não lhes leves em conta este pecado.",
  "At 11,23":"Exortava todos a permanecerem fiéis ao Senhor, com firmeza de coração.",
  "Ap 2,10":"Sê fiel até a morte, e eu te darei a coroa da vida.",
  "1Pd 3,15":"Estai sempre prontos a dar razão da vossa esperança.",
  "2Ts 2,15":"Permanecei firmes e guardai os ensinamentos que vos transmitimos.",
  "Sl 46,10":"Parai e sabei que eu sou Deus.",
  "Jo 14,6":"Eu sou o caminho, a verdade e a vida.",
  "Rm 12,12":"Alegrai-vos na esperança, sede pacientes na tribulação e perseverai na oração.",
  "Mt 5,7":"Bem-aventurados os misericordiosos, porque alcançarão misericórdia.",
  "Jo 13,34":"Amai-vos uns aos outros. Como eu vos amei, assim também vós deveis amar-vos.",
  "Jo 17,21":"Que todos sejam um, para que o mundo creia.",
  "Rm 10,15":"Como são belos os pés dos que anunciam boas-novas!",
  "Mt 28,19":"Ide, pois, e fazei discípulos todos os povos.",
  "Js 1,9":"Sê forte e corajoso. O Senhor teu Deus estará contigo por onde quer que andes.",
  "Sl 121,8":"O Senhor guardará tua saída e tua chegada, desde agora e para sempre.",
  "Mt 6,25":"Não vos preocupeis com a vossa vida; vosso Pai celeste sabe do que precisais.",
  "Jo 6,56":"Quem come a minha carne e bebe o meu sangue permanece em mim, e eu nele.",
  "Mt 20,26":"Quem quiser tornar-se grande entre vós, seja aquele que vos serve.",
  "Sl 18,3":"O Senhor é minha rocha, minha fortaleza e meu libertador.",
  "Mt 9,9":"Segue-me. Ele se levantou e o seguiu.",
  "Jo 1,41":"Encontramos o Messias.",
  "Jo 1,46":"Vem e vê.",
  "Jo 1,47":"Aí vem um verdadeiro israelita, em quem não há falsidade.",
  "Jo 20,28":"Meu Senhor e meu Deus!",
  "At 1,26":"A sorte caiu sobre Matias, que foi juntado aos onze apóstolos.",
  "Jo 15,4":"Permanecei em mim, e eu permanecerei em vós.",
  "Mt 6,6":"Quando orares, entra no teu quarto, fecha a porta e ora ao teu Pai em segredo.",
  "Mt 25,36":"Estive doente, e cuidastes de mim.",
  "Mt 5,3":"Bem-aventurados os pobres em espírito, porque deles é o Reino dos Céus.",
  "Lc 1,28":"Ave, cheia de graça, o Senhor está contigo.",
  "Lc 10,38":"Marta acolheu-o em sua casa.",
  "Mt 11,29":"Aprendei de mim, que sou manso e humilde de coração."
};

const $ = id => document.getElementById(id);
let current = null;
$("catalogHint").textContent = `São ${SAINTS.length} santos e santas para conhecer e ter como inspiração · Sem cadastro.`;

function basePageUrl(){
  return location.origin + location.pathname;
}

function shareUrlFor(saint){
  return `${basePageUrl()}?santo=${encodeURIComponent(saint.slug)}`;
}

function showSaint(saint, updateUrl = true){
  current = saint;
  $("saintCategory").textContent = saint.category;
  $("saintName").textContent = saint.name;
  $("saintBio").textContent = saint.bio;
  $("saintIntention").textContent = saint.intention;
  $("saintVerse").textContent = saint.verse;
  $("verseText").textContent = verseNotes[saint.verse] || "Leia esta passagem na Bíblia e guarde sua mensagem no coração.";
  $("result").classList.add("show");
  if(updateUrl && history.replaceState){
    history.replaceState(null, "", `?santo=${encodeURIComponent(saint.slug)}`);
  }
  setTimeout(() => $("result").scrollIntoView({behavior:"smooth",block:"start"}), 120);
}

function draw(){
  let idx = Math.floor(Math.random() * SAINTS.length);
  if(current && SAINTS.length > 1){
    while(SAINTS[idx].slug === current.slug) idx = Math.floor(Math.random() * SAINTS.length);
  }
  showSaint(SAINTS[idx]);
}

function prayerMessage(){
  return `✦ SEU SANTO PARA 2027 ✦\n${current.name}\n\nHISTÓRIA\n${current.bio}\n\nINTENÇÃO PARA 2027\n${current.intention}\n\nPALAVRA: ${current.verse}\n${verseNotes[current.verse] || ""}\n\nParóquia São Sebastião – Diocese de Petrópolis`;
}

$("drawBtn").addEventListener("click", draw);
$("againBtn").addEventListener("click", draw);
$("printBtn").addEventListener("click", () => window.print());

$("copyBtn").addEventListener("click", async () => {
  if(!current) return;
  try{
    await navigator.clipboard.writeText(prayerMessage());
    $("copyBtn").textContent = "✓ Oração copiada";
    setTimeout(() => $("copyBtn").textContent = "Copiar oração", 1800);
  }catch{ alert(prayerMessage()); }
});

$("shareBtn").addEventListener("click", async () => {
  if(!current) return;
  const url = shareUrlFor(current);
  if(navigator.share){
    try{ await navigator.share({title:`Meu santo para 2027: ${current.name}`,text:prayerMessage(),url}); return; }
    catch{}
  }
  try{
    await navigator.clipboard.writeText(url);
    $("shareBtn").textContent = "✓ Link copiado";
    setTimeout(() => $("shareBtn").textContent = "↗ Compartilhar link", 1800);
  }catch{ alert(url); }
});

const qrDialog = $("qrDialog");
$("qrBtn").addEventListener("click", () => {
  $("qrImg").src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(basePageUrl())}`;
  qrDialog.showModal();
});
$("closeQrBtn").addEventListener("click", () => qrDialog.close());

const paramSlug = new URLSearchParams(location.search).get("santo");
if(paramSlug){
  const found = SAINTS.find(s => s.slug === paramSlug);
  if(found) showSaint(found, false);
}
