export default {
  "inspection": {
    "screens": {
      "plant": [
        "En planta",
        "Producción y calidad de cuatro líneas",
        "Compara la producción prevista y real con el porcentaje de piezas aceptadas a la primera. Consulta el mantenimiento y los defectos por proveedor."
      ],
      "orders": [
        "Localizar lote",
        "Órdenes con avance y plazos",
        "Filtra por línea y consulta las inspecciones y las órdenes retenidas."
      ],
      "failed": [
        "Aislar el fallo",
        "Inspección de válvulas con dos rechazos",
        "Se aceptan 58 de 60 conjuntos. El informe de no conformidad recoge orden, proveedor y cantidad rechazada."
      ],
      "defect": [
        "Asignar tareas",
        "Causa y medidas de contención",
        "Registra la causa y la contención, con responsable y plazo para corregir el defecto."
      ],
      "correct": [
        "Verificar",
        "Acciones completadas y verificadas",
        "El cierre exige verificar todas las acciones obligatorias."
      ]
    },
    "lenses": [
      [
        "Producción por línea",
        "Torneado alcanza el 84 % del plan y mecanizado CNC el 53 %. Filtra las órdenes por línea."
      ],
      [
        "Estado de las máquinas",
        "Funcionan 10 de 16 máquinas. El gráfico distingue mantenimiento, inactividad y desconexión."
      ]
    ],
    "title": "Control industrial",
    "discipline": "Producción y calidad",
    "area": [
      "Fabricación y calidad",
      "Relaciona cada rechazo con la orden, la cantidad afectada y la corrección hasta verificar el resultado."
    ],
    "summary": "Compara la producción con el plan y sigue una incidencia hasta verificar la solución.",
    "roles": "Planificación, inspección e ingeniería de calidad",
    "problem": "Una partida puede cumplir el objetivo de producción y fallar en la inspección. Hay que localizar el origen y asignar la corrección.",
    "story": "Cuando falla una pieza",
    "insight": "¿Cuándo se puede cerrar?",
    "detail": "Intenta cerrar el informe al terminar la reparación y después de verificarla.",
    "heading": "Revisión de calidad",
    "capability": "Desde la orden de fabricación se identifica al proveedor del lote rechazado y a la persona responsable de la siguiente medida.",
    "application": "Antes del cierre, el supervisor distingue las correcciones pendientes de revisión de los defectos ya resueltos."
  },
  "dispatch": {
    "screens": {
      "field": [
        "Vista del servicio",
        "Visitas diarias y próximo mantenimiento",
        "La ficha del cliente reúne equipos y visitas. La vista general destaca tareas sin asignar y revisiones próximas."
      ],
      "board": [
        "Priorizar",
        "Órdenes por estado y prioridad",
        "Consulta las urgencias en una tabla ordenable o en el tablero."
      ],
      "week": [
        "Plan semanal",
        "Calendario por técnico",
        "Compara la disponibilidad por persona y semana."
      ],
      "schedule": [
        "Reservar hora",
        "Horario, equipo y tareas",
        "Elige cliente, equipo, duración y tareas. Se bloquean citas simultáneas del mismo técnico."
      ],
      "visit": [
        "En el lugar",
        "Datos de la intervención",
        "El técnico consulta el número de serie, el contacto y las tareas, y actualiza el estado."
      ],
      "report": [
        "Informar",
        "Parte de servicio imprimible",
        "El parte recoge técnico, equipo y notas sin volver a introducirlos."
      ]
    },
    "lenses": [
      [
        "Agenda diaria",
        "Falta asignar una visita. Compara los huecos disponibles."
      ],
      [
        "Estado del servicio",
        "Distingue las solicitudes nuevas de las visitas programadas y consulta prioridades."
      ]
    ],
    "title": "Servicio técnico",
    "discipline": "Asistencia y planificación",
    "area": [
      "Trabajo de campo",
      "Coordina equipos, horarios y visitas y aprovecha las notas para preparar el informe."
    ],
    "summary": "Organiza solicitudes, agendas y partes de servicio desde la primera llamada.",
    "roles": "Coordinación, técnicos y administración",
    "problem": "Una urgencia obliga a comprobar quién está libre, qué equipo hay en las instalaciones y qué se hizo en la última visita.",
    "story": "De la llamada al informe",
    "insight": "¿Cabe otra visita?",
    "detail": "A las 10:00 aún queda media hora de trabajo. Mueve el inicio hasta encontrar 90 minutos libres.",
    "heading": "En la próxima llamada",
    "capability": "El número de serie permite consultar intervenciones anteriores si se repite la avería.",
    "application": "Las notas del técnico pasan al informe que la oficina puede entregar al cliente sin volver a pedir los datos."
  },
  "receipt": {
    "screens": {
      "stores": [
        "Entre almacenes",
        "Valor, alertas y movimientos por sede",
        "Consulta pedidos y avisos de reposición. Los traslados conservan el total entre almacenes."
      ],
      "receive": [
        "36 pedidas",
        "Pedido PO-260057 para Módena",
        "Las 36 mangueras hidráulicas aún no están disponibles para vender."
      ],
      "twelve": [
        "12 recibidas",
        "Registro de entrada de 12 unidades",
        "La cantidad recibida se contrasta con el saldo pendiente."
      ],
      "partial": [
        "24 pendientes",
        "Entrega parcial del pedido",
        "Compras puede reclamar las 24 restantes sin perder el historial."
      ],
      "ledger": [
        "Rastrear entrada",
        "Movimiento de 12 unidades en Módena",
        "El aumento de 12 unidades remite al pedido PO-260057."
      ],
      "sales": [
        "Reservar",
        "Ventas y reservas confirmadas",
        "La venta reserva unidades. El envío descuenta existencias y libera la reserva."
      ]
    },
    "lenses": [
      [
        "Movimientos",
        "Compara entradas y salidas y localiza la operación que explica la diferencia."
      ],
      [
        "Valor por categoría",
        "Filtra por almacén para ver la composición del inventario."
      ]
    ],
    "title": "Control de stock",
    "discipline": "Compras y almacén",
    "area": [
      "Inventario y compras",
      "Coordina entregas parciales, saldos por almacén y reservas para ventas."
    ],
    "summary": "Sigue la mercancía desde la entrega del proveedor hasta la reserva de un cliente.",
    "roles": "Compras, almacén y ventas",
    "problem": "Si llega un tercio del pedido, compras debe reclamar el resto y ventas necesita saber cuánto puede ofrecer.",
    "story": "Una entrega en dos partes",
    "insight": "¿Qué queda disponible?",
    "detail": "Resta las reservas de las existencias físicas. La misma regla protege las unidades comprometidas durante traslados y ajustes.",
    "heading": "La próxima compra",
    "capability": "Compara las entregas pendientes con las existencias bajas de cada almacén antes de pedir más.",
    "application": "Los traslados solo utilizan el saldo libre para respetar las reservas de clientes."
  },
  "documents": {
    "screens": {
      "paper": [
        "Mesa de revisión",
        "Carga de trabajo y vencimientos",
        "Separa expedientes pendientes y resueltos. Busca por proveedor, campos o texto."
      ],
      "inbox": [
        "Recibir",
        "Archivos y responsables",
        "Filtra PDF, imágenes y textos por categoría, estado o incidencia."
      ],
      "templates": [
        "Definir reglas",
        "Plantillas por documento",
        "Una factura necesita el pedido y un certificado, la fecha de caducidad."
      ],
      "extracted": [
        "Comprobar",
        "Campos de la factura 1001",
        "La base de 900 y el impuesto de 198 suman 1.098. Los descuadres y duplicados bloquean la aprobación."
      ],
      "approve": [
        "Decidir",
        "Opciones de aprobación",
        "Solicita una corrección, explica el rechazo o aprueba. Cada decisión queda registrada."
      ],
      "expiry": [
        "Renovar",
        "Calendario de vencimientos",
        "Vincula cada certificado con el que lo sustituye."
      ]
    },
    "lenses": [
      [
        "Decisiones",
        "El responsable puede pedir cambios, rechazar con motivo o aprobar."
      ],
      [
        "Categorías",
        "Cada plantilla define datos y comprobaciones."
      ]
    ],
    "title": "Gestión documental",
    "discipline": "Revisión y aprobación",
    "area": [
      "Documentos y automatización",
      "Extrae datos, verifica importes y deriva incidencias a revisión. Podemos diseñar una lectura asistida por IA para formatos variables."
    ],
    "summary": "Convierte archivos en registros comprobados con una cola de revisión y un historial de decisiones.",
    "roles": "Contabilidad, revisión y autorización",
    "problem": "Un total incorrecto, una referencia ausente o un número repetido deben detectarse antes de aprobar la factura.",
    "story": "Revisar un documento",
    "insight": "¿Y si es un escaneo?",
    "detail": "La plantilla lee texto seleccionable. Los valores de un escaneo se introducen a mano y se verifican igual.",
    "heading": "Qué automatizar",
    "capability": "Una plantilla localiza valores identificados en un PDF de texto. El equipo revisa referencias ausentes, importes y duplicados.",
    "application": "El mismo proceso sirve para controlar facturas en contabilidad y vigencias de certificados en compras."
  },
  "enquiry": {
    "screens": {
      "craft": [
        "En el taller",
        "Portada con el gato del taller",
        "La presentación del artesano y su gato da paso a la colección. Desde el móvil o el ordenador se puede revisar la selección antes de contactar."
      ],
      "craftlist": [
        "Explorar",
        "Figuras por colección y carácter",
        "Busca por colección o personalidad un gato que recuerde a alguien."
      ],
      "piece": [
        "Elegir pieza",
        "Marmalade Siesta con precio a consultar",
        "Elige cantidad y sugiere un color, tamaño o detalle al artesano."
      ],
      "cart": [
        "Revisar cesta",
        "Figura y controles de cantidad",
        "Cada nota distinta ocupa una línea aunque el diseño se repita."
      ],
      "letter": [
        "Consultar",
        "Selección, destino y fecha",
        "Revisa las piezas e indica contacto, destino y fecha deseada. El taller debe confirmar disponibilidad, precio y plazo."
      ]
    },
    "lenses": [
      [
        "Selección para el taller",
        "La cantidad y las instrucciones acompañan a cada pieza."
      ],
      [
        "Marmalade Siesta",
        "Encuentra esta figura por colección o personalidad."
      ]
    ],
    "title": "CattoCraft",
    "discipline": "Artesanía por encargo",
    "area": [
      "Encargos a medida",
      "Mantén las preferencias, cantidades y necesidades de entrega en cada consulta."
    ],
    "summary": "Diseñamos CattoCraft para descubrir arte felino hecho a mano, indicar detalles personales y preparar una solicitud de presupuesto.",
    "roles": "Coleccionistas, compradores de regalos y organizaciones",
    "problem": "La colección reúne obras en series pequeñas. Un regalo y un encargo escolar pueden requerir distintos colores, cantidades y plazos.",
    "story": "Del catálogo a la consulta",
    "insight": "Dos regalos, dos notas",
    "detail": "Añade la misma pieza dos veces con instrucciones distintas para diferenciar los regalos. Este ejemplo no envía consultas.",
    "heading": "Datos para el taller",
    "capability": "El diseño, la cantidad y las preferencias permiten valorar la viabilidad antes de elaborar un presupuesto.",
    "application": "El destino y la fecha ayudan a acordar la entrega de regalos y pedidos colectivos."
  },
  "interiors": {
    "screens": {
      "casa": [
        "Primero, el ambiente",
        "Sala y enlace a la colección",
        "Los enlaces de la sala, los diseñadores y las colecciones permiten explorar 24 artículos."
      ],
      "sofas": [
        "Filtrar",
        "Sofás con filtros de material y color",
        "Cambia de idioma sin salir de la página y filtra por diseñador, material, precio y disponibilidad."
      ],
      "finish": [
        "Acabado",
        "Modulo Sofa en tres acabados",
        "Compara las tres opciones, las medidas y los cuidados antes de guardar o elegir."
      ],
      "bag": [
        "Cesta",
        "Acabado natural y entrega estándar",
        "Ajusta la cantidad de cada acabado por separado."
      ],
      "checkout": [
        "Entrega",
        "Resumen de compra y entrega",
        "El resumen acompaña la revisión de datos y entrega. El ejemplo no genera pedidos ni procesa pagos."
      ]
    },
    "lenses": [
      [
        "Acabado natural",
        "Cada acabado del sofá se conserva en una línea propia."
      ],
      [
        "Selección de muebles",
        "Combina filtros de material, precio y diseñador o guarda favoritos."
      ]
    ],
    "title": "Catálogo de muebles",
    "discipline": "Venta de mobiliario",
    "area": [
      "Comercio digital",
      "Conecta ambientes, variantes y opciones de entrega en una experiencia multilingüe."
    ],
    "summary": "Pasa de un ambiente a un acabado concreto, guarda favoritos y elige la entrega.",
    "roles": "Clientes particulares y profesionales del diseño",
    "problem": "Quien descubre un sofá en una estancia necesita conservar material, color y medidas al cambiar de idioma o recuperar su selección.",
    "story": "Amueblar un espacio",
    "insight": "¿Qué cambia el total?",
    "detail": "Aplica un 10 % de descuento y selecciona envío urgente. Solo se rebaja el sofá, por lo que la tarifa de entrega se mantiene.",
    "heading": "Elegir con criterio",
    "capability": "Desde el ambiente se accede a medidas y cuidados. Guarda favoritos para compararlos después.",
    "application": "Ver acabado, descuento y entrega por separado aclara qué incluye el precio."
  }
}
