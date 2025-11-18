


import type { KegelWorkout, AudioTrack, BonusItem, ControlLevel, StrategicPosition, TouchingTechnique } from './types';
import { ClockIcon, HandRaisedIcon, HeartIcon, SparklesIcon } from './components/icons/BonusIcons';
import { AnchorIcon, DecompressionIcon, PresenceIcon, PressureIcon, RhythmIcon } from './components/icons/TechniqueIcons';

export const KEGEL_WORKOUTS: KegelWorkout[] = [
  {
    type: 'controle',
    title: 'Treinos para Controle da Ejaculação',
    description: 'Fortaleça seu assoalho pélvico para um controle superior.',
    exercises: [
      { id: 'c1', name: 'Contração Lenta', level: 'Iniciante', description: 'Controle e consciência muscular.', sets: 3, reps: 10, holdTime: 3, restTime: 3, gifPlaceholder: 'bg-blue-200' },
      { id: 'c2', name: 'Resistência Progressiva', level: 'Intermediário', description: 'Aumente sua resistência.', sets: 3, reps: 12, holdTime: 5, restTime: 5, gifPlaceholder: 'bg-green-200' },
      { id: 'c3', name: 'Maratona do Controle', level: 'Avançado', description: 'Máximo controle e força.', sets: 4, reps: 15, holdTime: 8, restTime: 4, gifPlaceholder: 'bg-red-200' },
    ]
  },
  {
    type: 'erecao',
    title: 'Treinos para Ereção Forte',
    description: 'Ative a circulação e os músculos para ereções mais potentes.',
    exercises: [
      { 
        id: 'e1', 
        name: 'Ativação Sanguínea', 
        level: 'Iniciante', 
        description: 'Este exercício ativa a circulação na região pélvica, glúteos e core inferior, preparando o corpo para maior rigidez e performance.', 
        sets: 3, 
        reps: 15, 
        holdTime: 2, 
        restTime: 2, 
        gifPlaceholder: 'bg-blue-200',
        tips: [
            'Mantenha uma respiração contínua e fluida.',
            'Execute movimentos suaves e ritmados.',
            'Foque na sensação de aquecimento na região pélvica.'
        ] 
      },
      { 
        id: 'e2', 
        name: 'Contrações Pulsadas', 
        level: 'Intermediário', 
        description: 'Contrações rápidas que fortalecem os músculos PC e BC, responsáveis por sustentar uma ereção firme e duradoura.', 
        sets: 3,
        reps: 15,
        holdTime: 1, 
        restTime: 1, 
        gifPlaceholder: 'bg-green-200',
        tips: [
            'Contraia com velocidade, sem tensionar o corpo.',
            'Mantenha os músculos dos glúteos relaxados.',
            'Concentre-se na área entre o escroto e o ânus.'
        ]
      },
      { 
        id: 'e3', 
        name: 'Impacto e Potência', 
        level: 'Avançado', 
        description: 'Um movimento poderoso que aumenta a capacidade de pressão sanguínea e o controle muscular, garantindo ereções firmes sob estímulo intenso.', 
        sets: 3,
        reps: 15,
        holdTime: 10, 
        restTime: 10, 
        gifPlaceholder: 'bg-red-200',
        tips: [
            'Suba o quadril com força e desça controladamente.',
            'Evite arquear a lombar em excesso.',
            'Foque em contrações pélvicas profundas no topo.'
        ]
      },
      {
        id: 'e4',
        name: 'Núcleo Pélvico Avançado',
        level: 'Avançado',
        description: 'Trabalha o core abdominal e o assoalho pélvico simultaneamente, criando uma base de estabilidade para otimizar o desempenho sexual.',
        sets: 3,
        reps: 15,
        holdTime: 3,
        restTime: 3,
        gifPlaceholder: 'bg-purple-200',
        tips: [
            'Mantenha o abdômen contraído durante o movimento.',
            'Evite criar tensão desnecessária no pescoço.',
            'Contraia o músculo PC no ponto máximo do exercício.'
        ]
      }
    ]
  }
];

export const AUDIO_TRACKS: AudioTrack[] = [
  { 
    id: 'a1', 
    title: 'Relaxamento & Liberação de Ansiedade', 
    category: 'Trilha 1', 
    duration: 12, 
    description: 'Libere a tensão e a ansiedade de desempenho.',
    meditationContent: [
        '“Encontre agora uma posição confortável.',
        'Relaxe seus ombros…\nSolte o ar devagar…\nE permita que seu corpo comece a desacelerar.',
        'Inspire profundamente…\nE ao expirar, imagine liberando toda a tensão acumulada do dia.',
        'Sinta seu peito se abrindo…\nSeu rosto suavizando…\nSua respiração fluindo com mais leveza.',
        'A cada respiração, seu corpo entende que está seguro.\nA cada respiração, sua mente se acalma um pouco mais.',
        'Agora, direcione sua atenção para o centro do seu corpo…\nPerceba como ele responde ao ar que entra…\nE como ele naturalmente relaxa quando o ar sai.',
        'Não há nada que você precise fazer.\nNada que você precise controlar.\nApenas respirar e permitir.',
        'Se algum pensamento vier, agradeça por ele…\nE deixe-o passar como uma nuvem distante.',
        'Dentro de você existe um ponto de calma profunda…\nUm espaço silencioso onde tudo é mais leve, mais claro e mais simples.\nVocê está entrando nele agora.',
        'Repita mentalmente, no seu ritmo:',
        'Eu estou seguro.\nEu estou presente.\nMeu corpo responde ao meu comando.',
        'A cada frase, sua mente libera um pouco mais de ansiedade…\nE você sente seu corpo mais estável, mais equilibrado, mais no controle.',
        'Permaneça nesse estado de calma…\nE deixe que sua respiração conduza o resto.”'
    ]
  },
  { 
    id: 'a2', 
    title: 'Bloqueio do Reflexo Ejaculatório', 
    category: 'Trilha 2', 
    duration: 15, 
    description: 'Reprograme a resposta do seu corpo para maior controle.',
    meditationContent: [
        '“Vamos começar trazendo toda sua atenção para o centro do seu corpo.\nSinta o ar entrando, expandindo o peito…\nE saindo lentamente, soltando qualquer tensão desnecessária.',
        'Agora, imagine que existe dentro de você um interruptor…\nUm pequeno comando interno…\nResponsável por ativar ou desativar o reflexo de impulso.',
        'E neste momento, você começa a aprender como acessar esse comando.',
        'Inspire fundo…\nE ao expirar, imagine esse interruptor desligando qualquer excesso de excitação mental.\nApenas estabilizando…\nApenas acalmando…\nApenas centralizando.',
        'Agora leve sua atenção suavemente para os músculos profundos da base do seu corpo.\nPerceba que eles respondem ao seu foco…\nSem força…\nSem pressão…\nApenas presença.',
        'Imagine esses músculos como linhas de energia que você pode ajustar…\nContrair levemente…\nOu relaxar totalmente.',
        'Toda vez que você inspira, você traz controle.\nToda vez que você expira, você libera o reflexo automático.',
        'Repita mentalmente:',
        'Eu desacelero o impulso.\nEu bloqueio o reflexo quando desejo.\nEu comando a resposta.',
        'A cada frase, seu sistema nervoso aprende uma nova rota…\nUma rota de domínio…\nUma rota de estabilidade…\nUma rota de controle consciente.',
        'Você está ensinando seu corpo a responder ao seu comando — e não ao reflexo.\nE cada vez que ouvir esta trilha, esse controle ficará mais natural.”'
    ]
  },
  { 
    id: 'a3', 
    title: 'Confiança Masculina & Presença', 
    category: 'Trilha 3', 
    duration: 10, 
    description: 'Aumente sua autoconfiança e foco no momento.',
    meditationContent: [
        '“Respire profundamente…\nE ao expirar, deixe seu corpo assumir uma postura de segurança.',
        'Agora, visualize uma versão sua…\nUma versão estável, calma, centrada…\nQue sabe exatamente como agir…\nE que confia totalmente em si.',
        'Essa versão é real.\nEla existe dentro de você.\nE começa a emergir agora.',
        'Inspire…\nE permita que essa confiança preencha o peito.\nExpire…\nE deixe qualquer insegurança se dissolver.',
        'Repita mentalmente:',
        'Meu corpo responde ao meu foco.\nMinha mente está presente.\nEu confio em mim.',
        'Sinta essa presença crescendo…\nSinta seu corpo mais firme…\nSua respiração mais profunda…\nSua mente mais clara.',
        'Quando você está presente, tudo flui.\nSeu corpo entende comandos com mais facilidade…\nSeu ritmo se ajusta sozinho…\nSua confiança se torna natural.',
        'Você não precisa provar nada.\nVocê apenas se conecta.',
        'Respire…\nE sinta essa força silenciosa dentro de você.\nEla sempre esteve aí.\nE agora, está desperta.”'
    ]
  },
  { 
    id: 'a4', 
    title: 'Controle Corpo-Mente Avançado', 
    category: 'Trilha 4', 
    duration: 5, 
    description: 'Sincronia total entre mente e corpo para performance máxima.',
    meditationContent: [
        '“Feche os olhos…\nInspire lenta e profundamente…\nE permita que sua mente comece a se alinhar com seu corpo.',
        'Agora, imagine duas linhas de energia:\nUma representando o corpo…\nE a outra representando a mente.',
        'Com cada respiração, essas duas linhas começam a se aproximar…\nHarmonicamente…\nNaturalmente…\nAté se unirem em uma única linha de controle.',
        'Você percebe que o corpo não age sozinho.\nA mente também não age sozinha.\nOs dois se comunicam…\nE quando essa comunicação acontece, o controle surge.',
        'Agora, leve sua atenção à sua respiração.\nPerceba como ela cria estabilidade.\nComo ela regula seus impulsos.\nComo ela silencia o reflexo automático.',
        'Inspire…\nE imagine um comando de firmeza subindo pelo corpo.\nExpire…\nE imagine o relaxamento descendo suavemente.',
        'Domínio é energia em equilíbrio.\nNem tensa demais…\nNem solta demais…\nApenas estável.',
        'Repita mentalmente:',
        'Eu coordeno meu corpo.\nEu comando minha mente.\nEu escolho o meu ritmo.',
        'Seu corpo aprende pela repetição.\nSua mente aprende pela atenção.\nE quando os dois caminham juntos…\nVocê alcança um nível avançado de controle.',
        'Permaneça nesse estado…\nProfundo, conectado, presente…\nE deixe essa integração crescer a cada treino.”'
    ]
  },
];

export const BONUS_ITEMS: BonusItem[] = [
    { id: 'b1', title: 'SOS Protocolo Pré-Jogo', description: 'Técnicas emergenciais de 5 minutos para confiança instantânea. Vale lembrar que só funciona depois de aprender as tecnicas "Mente-corpo e exercicios Kegel"', icon: ClockIcon },
    { id: 'b2', title: '5 Técnicas do Toque que Mudam o Jogo', description: 'Aprenda toques estratégicos para elevar a experiência.', icon: HandRaisedIcon },
    { id: 'b3', title: 'Guia de 12 Posições Estratégicas', description: 'Posições que favorecem o seu controle e o prazer mútuo.', icon: HeartIcon },
    { id: 'b4', title: '7 Hábitos Diários para Saúde Sexual', description: 'Rotinas simples para manter sua performance em alta.', icon: SparklesIcon },
];

export const CONTROL_LEVELS: ControlLevel[] = [
    {
        level: 1,
        title: 'Consciência Muscular',
        description: 'Aprenda a identificar e isolar o músculo PC, a base do seu controle.',
        exercises: [
            { name: 'Encontre o Músculo', holdTime: 2, restTime: 4, reps: 15, description: 'Contrai e relaxa suavemente para sentir a ativação.', tip: 'Imagine que está tentando parar o fluxo de urina. Esse é o músculo.' },
        ],
        miniLesson: { title: 'O Músculo-Chave', content: 'O músculo pubococcígeo (PC) funciona como uma válvula. Aprender a controlá-lo conscientemente é o primeiro passo para dominar o reflexo ejaculatório.' }
    },
    {
        level: 2,
        title: 'Contração Rápida',
        description: 'Desenvolva a agilidade do músculo para responder instantaneamente.',
        exercises: [
            { name: 'Pulsos de Controle', holdTime: 1, restTime: 1, reps: 20, description: 'Contrações rápidas e curtas para treinar a resposta imediata.', tip: 'Foque na velocidade da contração, não na força. Seja rápido e preciso.' },
        ],
        miniLesson: { title: 'Erro Comum: Força Excessiva', content: 'Muitos homens contraem com força demais, tensionando a pélvis e acelerando o processo. O segredo é a contração sutil e isolada.' }
    },
    {
        level: 3,
        title: 'Contração Lenta & Sustentada',
        description: 'Crie resistência para manter o controle por mais tempo.',
        exercises: [
            { name: 'Resistência Alfa', holdTime: 5, restTime: 5, reps: 10, description: 'Mantenha a contração constante e controlada.', tip: 'A contração deve ser firme, mas não máxima. Cerca de 70% da sua força.' },
        ],
        miniLesson: { title: 'Resistência é o Jogo', content: 'Manter uma contração leve e prolongada ensina seu corpo a gerenciar a excitação sem atingir o ponto de não retorno. É aqui que o verdadeiro controle nasce.' }
    },
    {
        level: 4,
        title: 'Respiração + Músculo',
        description: 'Sincronize sua respiração com a contração para um controle superior.',
        exercises: [
            { name: 'Sincronia Total', holdTime: 4, restTime: 6, reps: 12, description: 'Combine o poder da respiração com o controle muscular.', tip: 'Expire lentamente ao contrair e inspire profundamente ao relaxar. Isso acalma o sistema nervoso.', breathingCue: 'Expire ao contrair, Inspire ao relaxar.' },
        ],
        miniLesson: { title: 'Por que Respirar Acalma?', content: 'Uma respiração lenta e profunda ativa o sistema parassimpático, que combate a resposta de "luta ou fuga". Isso diminui a ansiedade e o impulso de ejacular.' }
    },
    {
        level: 5,
        title: 'Domínio do Reflexo',
        description: 'Simule e controle o reflexo em um ambiente seguro.',
        exercises: [
            { name: 'Desativação de Emergência', holdTime: 8, restTime: 3, reps: 8, description: 'Contrações longas seguidas de relaxamento rápido para dominar o clímax.', tip: 'Quando sentir o impulso, respire fundo e segure a contração. Você está no comando.' },
        ],
        miniLesson: { title: 'Você no Controle', content: 'Parabéns! Você treinou seu corpo e mente para reconhecer e controlar o reflexo. Agora, você não é mais um passageiro, mas o piloto da sua performance.' }
    }
];

export const STRATEGIC_POSITIONS: StrategicPosition[] = [
    { id: 'p1', name: 'Base Estável', level: 'Iniciante', description: 'Uma posição de apoio firme que facilita o controle do movimento.', benefits: ['Maior estabilidade', 'Controle respiratório', 'Ritmo mais constante'], imagePlaceholder: 'https://i.ibb.co/8D6Ys36X/Captura-de-tela-2025-11-17-190841.png', instructions: 'Posicione-se com uma base de apoio ampla e joelhos levemente flexionados, permitindo que o quadril se mova de forma livre e controlada.', controlTips: 'Use os músculos do core para iniciar o movimento, não apenas o impulso. Isso isola a musculatura pélvica e aumenta o controle.', breathing: 'Inspire ao recuar e expire lentamente ao avançar. Uma respiração profunda e abdominal mantém o sistema nervoso calmo.', rhythm: 'Inicie com um ritmo lento e constante. O objetivo não é a velocidade, mas a consistência. Mantenha cada movimento deliberado.' },
    { id: 'p2', name: 'Ângulo de Resistência', level: 'Iniciante', description: 'Permite movimentos curtos e controlados, reduzindo estímulos excessivos.', benefits: ['Aumenta a duração', 'Evita picos de sensibilidade', 'Ideal para treino de controle'], imagePlaceholder: 'https://i.ibb.co/yncgVYL6/Captura-de-tela-2025-11-17-193004.png', instructions: 'Ajuste o ângulo de penetração para que seja menos direto. Movimentos mais curtos e focados na entrada são ideais aqui.', controlTips: 'Contraia levemente o músculo PC em um padrão de 2 segundos contraído, 2 segundos relaxado para treinar a resistência.', breathing: 'Mantenha a respiração superficial e regular. Evite prender a respiração, o que pode aumentar a tensão.', rhythm: 'Adote um ritmo de "um para frente, um para trás", sem acelerações bruscas. O controle está na previsibilidade.' },
    { id: 'p3', name: 'Postura de Respiração Guiada', level: 'Intermediário', description: 'Facilita sincronizar respiração e movimento para reduzir tensão corporal.', benefits: ['Controle corporal ampliado', 'Redução da ansiedade', 'Maior consciência física'], imagePlaceholder: 'https://i.ibb.co/wtJznZ9/Captura-de-tela-2025-11-17-195628.png', instructions: 'Escolha uma posição onde seu tronco esteja ereto, facilitando a expansão completa do diafragma.', controlTips: 'Concentre-se em relaxar os ombros e a mandíbula. A tensão nessas áreas se transfere para a pelve.', breathing: 'Use a técnica "4-7-8": inspire por 4 segundos, segure por 7 e expire lentamente por 8. Isso acalma o sistema nervoso central.', rhythm: 'Deixe sua respiração ditar o ritmo. Movimente-se no fluxo da sua expiração, mantendo a calma.' },
    { id: 'p4', name: 'Alinhamento Confortável', level: 'Iniciante', description: 'Promove conexão e reduz esforço muscular.', benefits: ['Sensação de segurança', 'Menor fadiga', 'Boa para reiniciar ritmo'], imagePlaceholder: 'https://i.ibb.co/1JpGNh6q/Captura-de-tela-2025-11-17-195842.png', instructions: 'Ambos os parceiros devem estar em posições relaxadas, com apoio adequado para as costas e pernas. O objetivo é minimizar o esforço muscular.', controlTips: 'Use esta posição para "resetar" se sentir que está perdendo o controle. Pare, respire fundo e recomece lentamente.', breathing: 'Respire em sincronia com sua parceira(o). Isso aumenta a conexão e promove um estado de relaxamento mútuo.', rhythm: 'O ritmo deve ser quase nulo inicialmente, focando em presença e sensações sutis antes de reintroduzir o movimento.' },
    { id: 'p5', name: 'Sincronização Profunda', level: 'Intermediário', description: 'Reforça a coordenação dos movimentos e aumenta presença mental.', benefits: ['Conexão emocional elevada', 'Ritmo fluido', 'Redução de tensão pélvica'], imagePlaceholder: 'https://i.ibb.co/QFddwH4P/Captura-de-tela-2025-11-17-190514.png', instructions: 'Posições que permitem contato visual e corporal são ideais. O foco é mover-se como uma unidade.', controlTips: 'Preste atenção aos sinais corporais da sua parceira(o) para ajustar seu movimento. A sintonia é a chave do controle aqui.', breathing: 'Tente espelhar a respiração um do outro. Isso cria uma conexão neurofisiológica que acalma e sincroniza.', rhythm: 'Construa o ritmo juntos. Comecem devagar e aumentem a intensidade de forma mútua e gradual.' },
    { id: 'p6', name: 'Controle Parcial', level: 'Intermediário', description: 'Favorece movimentos lentos e modulados para treinar resistência.', benefits: ['Mantém foco', 'Melhora controle muscular', 'Ideal para “segurar o momento”'], imagePlaceholder: 'https://i.ibb.co/MkVSnvYG/Captura-de-tela-2025-11-17-200649.png', instructions: 'Limite a profundidade da penetração pela metade. O exercício é focado na entrada e saída controlada desta zona.', controlTips: 'Pratique a "borda": aproxime-se do ponto de não retorno e recue. Repita isso para expandir sua zona de controle.', breathing: 'Expire longamente ao se aproximar da borda. Isso ajuda a dissipar a energia e a manter o controle.', rhythm: 'Use um ritmo deliberadamente lento e provocante. A tensão controlada é a ferramenta de treino.' },
    { id: 'p7', name: 'Apoio Lateral', level: 'Iniciante', description: 'Distribui o peso do corpo e reduz estímulo excessivo.', benefits: ['Ótimo para iniciantes', 'Reduz sensibilidade', 'Estável e confortável'], imagePlaceholder: 'https://i.ibb.co/39jVbSKB/Captura-de-tela-2025-11-17-200719.png', instructions: 'Ambos deitados de lado, um de frente para o outro ou na mesma direção. O movimento pélvico é mais limitado e, portanto, mais fácil de controlar.', controlTips: 'Use a mão livre para apoiar-se e modular a intensidade. O controle aqui é mais sobre o ajuste fino do que sobre a força.', breathing: 'A respiração tende a ser mais natural e relaxada nesta posição. Mantenha-a consciente e constante.', rhythm: 'O ritmo é naturalmente mais lento e menos intenso, ideal para prolongar a duração sem esforço excessivo.' },
    { id: 'p8', name: 'Pressão Reduzida', level: 'Intermediário', description: 'Minimiza profundidade para prolongar a relação.', benefits: ['Evita sobrecarga', 'Maior tempo de controle', 'Melhora técnica de ritmo'], imagePlaceholder: 'https://i.ibb.co/ynfXDZxT/Captura-de-tela-2025-11-17-195216.png', instructions: 'A mulher controla a profundidade e o ritmo, permitindo que o homem se concentre exclusivamente em relaxar e gerenciar a excitação.', controlTips: 'Sua tarefa é focar em manter o músculo PC relaxado. Entregue o controle do movimento e domine o controle da sua resposta interna.', breathing: 'Concentre-se em expirações longas e relaxantes. Solte o ar e solte a tensão.', rhythm: 'O ritmo é ditado pela parceira(o). Aprenda a surfar as ondas de intensidade sem perder sua própria calma interna.' },
    { id: 'p9', name: 'Ritmo Guiado', level: 'Intermediário', description: 'Ótima para treinar consistência e adaptação do movimento.', benefits: ['Melhora coordenação', 'Reduz estímulos inesperados', 'Fortalece autocontrole'], imagePlaceholder: 'https://i.ibb.co/tMSYGZZW/Captura-de-tela-2025-11-17-200703.png', instructions: 'Em uma posição sentada, use as mãos para guiar o quadril da parceira(o), estabelecendo um ritmo mútuo e controlado.', controlTips: 'A liderança do movimento permite que você dite a velocidade e a intensidade, ajustando conforme sua necessidade de controle.', breathing: 'Coordene a respiração com o movimento das mãos. Expire ao empurrar suavemente, inspire ao puxar.', rhythm: 'Crie um padrão rítmico e mantenha-o. A consistência acalma o sistema nervoso e previne picos de excitação.' },
    { id: 'p10', name: 'Postura de Conexão', level: 'Avançado', description: 'Foco total em presença e comunicação com parceira(o).', benefits: ['Confiança', 'Segurança emocional', 'Redução natural da ansiedade'], imagePlaceholder: 'https://i.ibb.co/tMKmstkb/Captura-de-tela-2025-11-17-200710.png', instructions: 'Posições que maximizam o contato pele a pele, abraços e contato visual. O movimento é secundário à conexão.', controlTips: 'Desloque o foco da performance para a sensação de união. Quando a mente está focada na conexão, a ansiedade diminui e o controle aumenta.', breathing: 'Respirem juntos. Sintam o peito um do outro subir e descer. A sincronia é a ferramenta mais poderosa aqui.', rhythm: 'Movimentos extremamente lentos ou até pausas completas, focando apenas no toque e na presença.' },
    { id: 'p11', name: 'Técnica de Baixa Intensidade', level: 'Iniciante', description: 'Minimiza sensibilidade para permitir uma progressão mais lenta.', benefits: ['Excelente para evitar gatilhos', 'Aumenta consistência', 'Ideal para treinos'], imagePlaceholder: 'https://i.ibb.co/CsKktkjb/Captura-de-tela-2025-11-17-201600.png', instructions: 'O homem fica deitado de costas, enquanto a parceira se senta sobre ele, de costas. Isso reduz o estímulo visual e a fricção direta.', controlTips: 'Concentre-se apenas nas sensações internas e no controle do músculo PC. É um ambiente de baixo estímulo para treino focado.', breathing: 'Use a respiração para manter um estado de relaxamento profundo. O objetivo é a dessensibilização consciente.', rhythm: 'O ritmo é lento e controlado pela parceira, permitindo que você se concentre 100% no seu treino interno.' },
    { id: 'p12', name: 'Modo Resistência Total', level: 'Avançado', description: 'Combina estabilidade + respiração + controle rítmico.', benefits: ['Controle máximo', 'Consciência corporal elevada', 'Ideal para quem quer evoluir rápido'], imagePlaceholder: 'https://i.ibb.co/b5X8zjNd/Captura-de-tela-2025-11-17-201755.png', instructions: 'Uma posição de prancha ou agachamento que exige força do core e das pernas, forçando a integração de todo o corpo.', controlTips: 'Contraia o core e o assoalho pélvico como uma unidade. A força integrada do corpo estabiliza o reflexo ejaculatório.', breathing: 'A respiração deve ser poderosa e controlada, como na prática de artes marciais. Expire com força controlada em cada movimento.', rhythm: 'O ritmo é deliberado e poderoso, mas totalmente sob seu comando. Cada movimento é uma demonstração de controle.' },
];

export const TOUCHING_TECHNIQUES: TouchingTechnique[] = [
    {
        id: 'tt1',
        name: 'Ancoragem Suave',
        description: 'Um toque estável que transmite segurança e reduz a ansiedade corporal. Usado para criar presença e confiança.',
        icon: AnchorIcon,
        practiceSteps: [
            { duration: 5, instruction: 'Posicione a mão' },
            { duration: 10, instruction: 'Mantenha pressão firme' },
            { duration: 10, instruction: 'Sincronize sua respiração' },
            { duration: 5, instruction: 'Finalize soltando lentamente' },
        ],
        checklist: ['Consistência no toque', 'Respiração tranquila', 'Ritmo estável'],
    },
    {
        id: 'tt2',
        name: 'Ritmo Guiado',
        description: 'Toque cadenciado que cria sintonia corporal e melhora a comunicação não-verbal.',
        icon: RhythmIcon,
        practiceSteps: [
            { duration: 8, instruction: '8 tempos lentos' },
            { duration: 8, instruction: '8 tempos contínuos' },
            { duration: 8, instruction: '8 tempos suaves' },
        ],
        checklist: ['Ritmo constante', 'Ausência de pressa', 'Movimentos sem interrupções'],
    },
    {
        id: 'tt3',
        name: 'Pressão Progressiva',
        description: 'Alternância de pressão para aumentar percepção corporal e reduzir tensão.',
        icon: PressureIcon,
        practiceSteps: [
            { duration: 10, instruction: 'Toque leve' },
            { duration: 10, instruction: 'Toque médio' },
            { duration: 10, instruction: 'Toque leve de novo' },
        ],
        checklist: ['Pressão controlada', 'Transições suaves', 'Atenção plena no toque'],
    },
    {
        id: 'tt4',
        name: 'Descompressão',
        description: 'Movimentos longos e contínuos para liberar tensão muscular e acalmar o corpo.',
        icon: DecompressionIcon,
        practiceSteps: [
            { duration: 15, instruction: 'Alongamento leve do toque' },
            { duration: 15, instruction: 'Deslize suave' },
            { duration: 10, instruction: 'Retorno lento' },
        ],
        checklist: ['Movimentos longos', 'Ombros relaxados', 'Respiração profunda'],
    },
    {
        id: 'tt5',
        name: 'Presença Total',
        description: 'Toque leve com foco mental e respiração sincronizada. Treina atenção e conexão.',
        icon: PresenceIcon,
        practiceSteps: [
            { duration: 10, instruction: 'Inspire profundamente' },
            { duration: 10, instruction: 'Toque leve e consciente' },
            { duration: 10, instruction: 'Solte o ar devagar' },
            { duration: 10, instruction: 'Mantenha foco visual ou mental' },
        ],
        checklist: ['Atenção plena', 'Respiração controlada', 'Zero distrações'],
    }
];
