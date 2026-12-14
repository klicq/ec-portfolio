export default {
  "inspection": {
    "screens": {
      "plant": [
        "Na fábrica",
        "Produção e qualidade em quatro linhas",
        "Compare o plano e a produção real com a taxa de aprovação à primeira. Consulte a manutenção e os defeitos por fornecedor."
      ],
      "orders": [
        "Localizar lote",
        "Ordens com progresso e prazos",
        "Filtre por linha e consulte as inspeções e ordens suspensas."
      ],
      "failed": [
        "Isolar a falha",
        "Inspeção com duas rejeições",
        "São aceites 58 dos 60 conjuntos. O relatório de não conformidade inclui ordem, fornecedor e quantidade rejeitada."
      ],
      "defect": [
        "Atribuir ação",
        "Causa e contenção",
        "Registe a causa e a contenção, o responsável e o prazo."
      ],
      "correct": [
        "Verificar",
        "Ações concluídas e verificadas",
        "Só se pode fechar o relatório após verificar todas as ações obrigatórias."
      ]
    },
    "lenses": [
      [
        "Produção por linha",
        "A tornearia atingiu 84% do plano e a maquinação CNC 53%. Filtre as ordens por linha."
      ],
      [
        "Estado das máquinas",
        "Funcionam 10 de 16 máquinas. O gráfico distingue manutenção, inatividade e paragem por desconexão."
      ]
    ],
    "title": "Controlo fabril",
    "discipline": "Fabrico e qualidade",
    "area": [
      "Produção e qualidade",
      "Associe a rejeição à ordem, à quantidade e à correção até à verificação final."
    ],
    "summary": "Compare a produção com o plano e acompanhe a correção de uma falha até à verificação.",
    "roles": "Planeamento, inspeção e engenharia da qualidade",
    "problem": "Um lote pode cumprir a meta de produção e falhar na inspeção. É preciso identificar a origem e atribuir a correção.",
    "story": "Uma peça rejeitada",
    "insight": "Quando fechar o relatório?",
    "detail": "Tente fechar o relatório no fim da reparação e depois de verificar o resultado.",
    "heading": "Revisão da qualidade",
    "capability": "A ordem de fabrico identifica o fornecedor do lote rejeitado e o responsável pela ação seguinte.",
    "application": "Antes de fechar o relatório, a chefia distingue as correções por verificar dos defeitos resolvidos."
  },
  "dispatch": {
    "screens": {
      "field": [
        "Visão do serviço",
        "Visitas e próximas manutenções",
        "A ficha de cliente reúne visitas e equipamentos. A vista geral destaca pedidos por atribuir e próximas revisões."
      ],
      "board": [
        "Prioridades",
        "Ordens por estado e prioridade",
        "Veja as urgências na tabela ou no quadro de trabalho."
      ],
      "week": [
        "Planear",
        "Semana por técnico",
        "Compare os horários livres por pessoa e semana."
      ],
      "schedule": [
        "Marcar visita",
        "Horário, tarefas e equipamento",
        "Escolha cliente, equipamento, duração e tarefas. O sistema impede sobreposições para o mesmo técnico."
      ],
      "visit": [
        "No local",
        "Dados da intervenção",
        "O técnico consulta o número de série, o contacto e as tarefas e atualiza o estado."
      ],
      "report": [
        "Relatório",
        "Relatório para impressão",
        "O relatório recupera técnico, equipamento e notas da visita."
      ]
    },
    "lenses": [
      [
        "Agenda diária",
        "Falta atribuir uma visita. Compare os horários livres."
      ],
      [
        "Estado dos pedidos",
        "Distinga novos pedidos de visitas marcadas e consulte prioridades."
      ]
    ],
    "title": "Assistência técnica",
    "discipline": "Assistência e planeamento",
    "area": [
      "Serviço no terreno",
      "Coordene pessoas, equipamento e tempo no local. Use as notas da visita para elaborar o relatório."
    ],
    "summary": "Articule pedidos de assistência, agendas e relatórios de intervenção.",
    "roles": "Coordenação, técnicos e pessoal administrativo",
    "problem": "Uma urgência exige saber quem está livre, que equipamento existe no local e o que foi feito na última visita.",
    "story": "Da chamada ao relatório",
    "insight": "Há tempo para outra visita?",
    "detail": "Às 10:00 ainda falta meia hora para a visita anterior terminar. Ajuste o início até encontrar 90 minutos livres.",
    "heading": "Na próxima chamada",
    "capability": "O número de série dá acesso ao histórico do equipamento quando a avaria se repete.",
    "application": "As notas do técnico passam para o relatório que o escritório pode entregar ao cliente sem voltar a pedir os dados."
  },
  "receipt": {
    "screens": {
      "stores": [
        "Entre armazéns",
        "Valor, movimentos e alertas por local",
        "Consulte encomendas e avisos de reposição. As transferências mantêm o total entre armazéns."
      ],
      "receive": [
        "36 pedidas",
        "Encomenda PO-260057 para Módena",
        "As 36 mangueiras hidráulicas ainda não estão disponíveis para venda."
      ],
      "twelve": [
        "12 recebidas",
        "Entrada de 12 unidades",
        "A quantidade recebida é validada face ao saldo em falta."
      ],
      "partial": [
        "24 em falta",
        "Receção parcial",
        "As compras acompanham as 24 restantes sem perder o histórico."
      ],
      "ledger": [
        "Rastrear",
        "Entrada de 12 unidades em Módena",
        "A referência liga o aumento de 12 unidades à encomenda PO-260057."
      ],
      "sales": [
        "Reservar",
        "Vendas e reservas",
        "A venda reserva unidades. A expedição reduz o saldo físico e liberta a reserva."
      ]
    },
    "lenses": [
      [
        "Movimentos",
        "Compare entradas e saídas e identifique a operação que explica a variação."
      ],
      [
        "Valor por categoria",
        "Filtre por local para analisar a composição do stock."
      ]
    ],
    "title": "Gestão de stock",
    "discipline": "Compras e armazém",
    "area": [
      "Inventário e compras",
      "Coordene entregas parciais, saldos de armazém e reservas de vendas."
    ],
    "summary": "Acompanhe a mercadoria desde a entrega do fornecedor até à reserva do cliente.",
    "roles": "Compras, armazém e vendas",
    "problem": "Se chegar um terço da encomenda, as compras têm de reclamar o restante e as vendas precisam de conhecer o saldo disponível.",
    "story": "Uma entrega em duas partes",
    "insight": "Quanto se pode vender?",
    "detail": "Subtraia as reservas às existências físicas. A regra também protege as reservas nas transferências e nos acertos.",
    "heading": "Planear compras",
    "capability": "Antes de encomendar, compare as entregas previstas com os níveis baixos de cada armazém.",
    "application": "As transferências usam apenas unidades disponíveis, protegendo as reservas de clientes."
  },
  "documents": {
    "screens": {
      "paper": [
        "Mesa de revisão",
        "Volume de trabalho e validades",
        "Separe pendentes e concluídos. Pesquise por fornecedor, campos ou texto."
      ],
      "inbox": [
        "Receber",
        "Ficheiros e responsáveis",
        "Filtre PDF, imagens e texto por categoria, estado ou exceção."
      ],
      "templates": [
        "Regras",
        "Modelos por documento",
        "Uma fatura pede a referência da encomenda e um certificado a data de validade."
      ],
      "extracted": [
        "Conferir",
        "Campos da fatura 1001",
        "A base de 900 mais 198 de imposto perfaz 1 098. Diferenças e duplicados impedem a aprovação."
      ],
      "approve": [
        "Decidir",
        "Opções de aprovação",
        "Peça uma correção, fundamente a recusa ou aprove. Cada decisão fica registada."
      ],
      "expiry": [
        "Renovar",
        "Calendário de validades",
        "Ligue o certificado ao documento que o substitui."
      ]
    },
    "lenses": [
      [
        "Decisão",
        "Peça uma correção, justifique a recusa ou aprove."
      ],
      [
        "Categorias",
        "Cada modelo define os campos e as verificações."
      ]
    ],
    "title": "Gestão documental",
    "discipline": "Revisão e aprovação",
    "area": [
      "Documentos e automação",
      "Extraia dados, confira valores e encaminhe exceções. Podemos criar uma leitura assistida por IA para formatos variáveis."
    ],
    "summary": "Transforme ficheiros em registos validados com uma fila de revisão e histórico de decisões.",
    "roles": "Contabilidade, revisores e responsáveis pela aprovação",
    "problem": "Totais incorretos, referências em falta e números repetidos exigem atenção antes da aprovação.",
    "story": "Conferir um documento",
    "insight": "E uma digitalização?",
    "detail": "O modelo lê texto selecionável. Os valores digitalizados são introduzidos à mão e passam pelas mesmas verificações.",
    "heading": "Onde automatizar",
    "capability": "Um modelo identifica valores num PDF de texto. A revisão centra-se em referências em falta, diferenças de valor e duplicados.",
    "application": "O mesmo processo permite à contabilidade conferir faturas e às compras acompanhar a validade dos certificados."
  },
  "enquiry": {
    "screens": {
      "craft": [
        "Na oficina",
        "Entrada da coleção com o gato da oficina",
        "A apresentação do artesão e do gato conduz à coleção. No telemóvel ou computador, é possível rever as escolhas antes de contactar a oficina."
      ],
      "craftlist": [
        "Explorar",
        "Figuras por coleção e carácter",
        "Procure por coleção ou personalidade um gato que lhe lembre alguém."
      ],
      "piece": [
        "Escolher",
        "Marmalade Siesta com preço sob consulta",
        "Escolha a quantidade e sugira uma cor, tamanho ou detalhe."
      ],
      "cart": [
        "Rever cesto",
        "Figura e comandos de quantidade",
        "Notas diferentes para o mesmo modelo ficam em linhas separadas."
      ],
      "letter": [
        "Pedir orçamento",
        "Seleção, destino e data",
        "Reveja as peças e indique contacto, destino e data desejada. Disponibilidade, preço e prazo ficam por confirmar com o artesão."
      ]
    },
    "lenses": [
      [
        "Seleção para o artesão",
        "Cada peça mantém a quantidade e as instruções."
      ],
      [
        "Marmalade Siesta",
        "Encontre a figura por coleção ou personalidade."
      ]
    ],
    "title": "CattoCraft",
    "discipline": "Artesanato por encomenda",
    "area": [
      "Encomendas à medida",
      "Mantenha as preferências, quantidades e necessidades de entrega em cada pedido."
    ],
    "summary": "Criámos a CattoCraft para descobrir peças artesanais inspiradas em gatos, indicar pormenores pessoais e preparar um pedido de orçamento.",
    "roles": "Colecionadores, compradores de presentes e organizações",
    "problem": "A coleção reúne peças em pequenas séries. Um presente e uma encomenda escolar podem exigir cores, quantidades e prazos diferentes.",
    "story": "Da coleção ao pedido",
    "insight": "Dois presentes, duas notas",
    "detail": "Adicione a mesma peça duas vezes com notas distintas para distinguir os presentes. O exemplo não envia pedidos.",
    "heading": "Indicações para o artesão",
    "capability": "Modelo, quantidade e preferências ajudam a avaliar a viabilidade antes de orçamentar.",
    "application": "Destino e data ajudam a combinar a entrega de presentes e encomendas de grupo."
  },
  "interiors": {
    "screens": {
      "casa": [
        "Primeiro, a sala",
        "Sala com ligação à coleção",
        "As ligações na sala, os designers e as coleções dão acesso a 24 artigos."
      ],
      "sofas": [
        "Filtrar",
        "Sofás com filtros de material e cor",
        "Mude de idioma na mesma página e filtre por designer, material, preço e disponibilidade."
      ],
      "finish": [
        "Acabamento",
        "Modulo Sofa em três acabamentos",
        "Compare as três opções, medidas e cuidados antes de guardar ou escolher."
      ],
      "bag": [
        "Cesto",
        "Acabamento natural e envio normal",
        "Ajuste a quantidade de cada acabamento em separado."
      ],
      "checkout": [
        "Entrega",
        "Resumo da compra e entrega",
        "O resumo acompanha a revisão dos dados e da entrega. O exemplo não cria encomendas nem cobra pagamentos."
      ]
    },
    "lenses": [
      [
        "Acabamento natural",
        "Cada acabamento do sofá ocupa uma linha própria."
      ],
      [
        "Seleção de móveis",
        "Combine filtros de material, preço e designer ou guarde favoritos."
      ]
    ],
    "title": "Catálogo de móveis",
    "discipline": "Comércio de mobiliário",
    "area": [
      "Comércio digital",
      "Ligue ambientes, variantes e opções de entrega numa experiência multilingue."
    ],
    "summary": "Passe de uma sala decorada à escolha do acabamento, guarde favoritos e selecione a entrega.",
    "roles": "Clientes particulares e profissionais de design",
    "problem": "Quem descobre um sofá numa sala precisa de preservar material, cor e dimensões ao mudar de idioma ou recuperar a seleção.",
    "story": "Mobilar uma sala",
    "insight": "O que altera o total?",
    "detail": "Aplique 10% de desconto e escolha o envio expresso. Só o sofá tem desconto. O custo do envio mantém-se.",
    "heading": "Escolher com confiança",
    "capability": "Do ambiente decorado passe às medidas e aos cuidados. Guarde favoritos para comparar mais tarde.",
    "application": "O acabamento, desconto e entrega em separado esclarecem o que o preço inclui."
  }
}
