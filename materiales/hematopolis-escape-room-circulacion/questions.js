window.ROOMS=[
  {
    "id": "alarma",
    "name": "Alerta en Hematópolis",
    "tag": "ACTIVA EL SISTEMA",
    "desc": "Investiga qué necesita transportar la sangre y deduce por qué falló el suministro.",
    "color": "#24c6e0",
    "symbol": "01",
    "skill": "FUNCIÓN · CAUSA Y EFECTO",
    "scene": "central"
  },
  {
    "id": "pulmones",
    "name": "La cámara pulmonar",
    "tag": "RECUPERA EL OXÍGENO",
    "desc": "Reconstruye el circuito menor desde el corazón hasta los pulmones y de vuelta.",
    "color": "#49dbbd",
    "symbol": "02",
    "skill": "RECORRIDOS · INFERENCIAS",
    "scene": "lungs"
  },
  {
    "id": "cuerpo",
    "name": "El mapa de los tejidos",
    "tag": "RESTABLECE EL REPARTO",
    "desc": "Sigue la circulación general y descubre qué sucede en los capilares del cuerpo.",
    "color": "#ffc777",
    "symbol": "03",
    "skill": "LOCALIZACIÓN · CONEXIONES",
    "scene": "cells"
  },
  {
    "id": "doble",
    "name": "El enigma del circuito",
    "tag": "DOS VUELTAS, UN SISTEMA",
    "desc": "Demuestra por qué el recorrido de la sangre es cerrado y doble.",
    "color": "#b4a0ff",
    "symbol": "04",
    "skill": "COMPARACIÓN · ARGUMENTACIÓN",
    "scene": "network"
  },
  {
    "id": "latido",
    "name": "La sala del pulso",
    "tag": "DESBLOQUEA EL CICLO",
    "desc": "Ordena las fases del latido y realiza cálculos de frecuencia cardíaca.",
    "color": "#ff809e",
    "symbol": "05",
    "skill": "SECUENCIAS · CÁLCULO",
    "scene": "heartbeat"
  },
  {
    "id": "valvulas",
    "name": "El código de las válvulas",
    "tag": "EVITA EL RETROCESO",
    "desc": "Investiga los dos ruidos cardíacos y qué ocurre si una válvula no ajusta.",
    "color": "#e8a9ff",
    "symbol": "06",
    "skill": "DIAGNÓSTICO · EVIDENCIAS",
    "scene": "valves"
  },
  {
    "id": "final",
    "name": "Reactor vital",
    "tag": "EL DESAFÍO INTEGRADO",
    "desc": "Combina todas las pistas para resolver un fallo realista del sistema.",
    "color": "#ffdf77",
    "symbol": "07",
    "skill": "TRANSFERENCIA · APRENDIZAJE",
    "scene": "reactor"
  }
];
window.CHALLENGES=[
  {
    "id": "q01",
    "room": 0,
    "kind": "single",
    "prompt": "Una célula recibe alimento, pero no oxígeno. ¿Qué misión del sistema circulatorio está fallando?",
    "answer": 1,
    "choices": [
      "Eliminar exclusivamente el dióxido de carbono",
      "Distribuir oxígeno a las células",
      "Fabricar huesos nuevos",
      "Regular el movimiento muscular"
    ],
    "explanation": "El aparato circulatorio distribuye nutrientes y oxígeno, y recoge los desechos que producen las células.",
    "hint": "Busca en el informe qué dos sustancias llegan a las células.",
    "evidence": "Pista A: los nutrientes no sustituyen al oxígeno.",
    "lead": "INCIDENTE 01 · Alerta de suministro",
    "data": {}
  },
  {
    "id": "q02",
    "room": 0,
    "kind": "multi",
    "prompt": "Selecciona todas las cargas que el aparato circulatorio transporta según el informe científico.",
    "answer": [
      0,
      2,
      3
    ],
    "choices": [
      "Oxígeno hacia las células",
      "Aire por el interior de las arterias",
      "Nutrientes hacia las células",
      "Sustancias de desecho retiradas de las células",
      "Huesos hacia los músculos"
    ],
    "explanation": "La sangre lleva oxígeno y nutrientes, y retira sustancias de desecho; no transporta aire en forma de burbujas ni huesos.",
    "hint": "Piensa en qué reciben y qué producen las células.",
    "evidence": "Pista B: un viaje tiene entregas y recogidas.",
    "lead": "REGISTRO DE CARGA",
    "data": {}
  },
  {
    "id": "q03",
    "room": 0,
    "kind": "single",
    "prompt": "Un equipo afirma: «Si el corazón late, todas las células reciben necesariamente oxígeno». ¿Cuál es la mejor valoración?",
    "answer": 2,
    "choices": [
      "Es cierto: el latido basta aunque el circuito esté interrumpido",
      "Es cierto si la sangre no tiene nutrientes",
      "No necesariamente: también hace falta un circuito funcional y oxigenación pulmonar",
      "Es falso porque el corazón nunca impulsa la sangre"
    ],
    "explanation": "El latido impulsa la sangre, pero también son imprescindibles el recorrido por los vasos y el intercambio de oxígeno en los pulmones.",
    "hint": "¿Qué otros elementos intervienen además del corazón?",
    "evidence": "Pista C: impulsor, recorrido e intercambio actúan juntos.",
    "lead": "DEBATE DE HIPÓTESIS",
    "data": {}
  },
  {
    "id": "q04",
    "room": 0,
    "kind": "match",
    "prompt": "Conecta cada elemento con su papel. No basta con reconocer su nombre.",
    "answer": [
      0,
      1,
      2
    ],
    "choices": [
      "Corazón → impulsa la sangre",
      "Vasos sanguíneos → permiten el recorrido",
      "Capilares del cuerpo → intercambian sustancias con las células"
    ],
    "explanation": "El corazón impulsa; los vasos conducen; en los capilares de los tejidos se entregan sustancias y se recogen desechos.",
    "hint": "Reconstruye el sistema desde la bomba hasta los tejidos.",
    "evidence": "Pista D: cada parte contribuye de un modo diferente.",
    "lead": "CENTRO DE CONTROL",
    "data": {
      "pairs": [
        [
          "Corazón",
          "Impulsa la sangre"
        ],
        [
          "Vasos sanguíneos",
          "Permiten que la sangre recorra el organismo"
        ],
        [
          "Capilares de los tejidos",
          "Permiten el intercambio con las células"
        ]
      ]
    }
  },
  {
    "id": "q05",
    "room": 1,
    "kind": "single",
    "prompt": "Sale sangre del ventrículo derecho. ¿Por cuál vaso continúa primero?",
    "answer": 1,
    "choices": [
      "Arteria aorta",
      "Arteria pulmonar",
      "Vena cava",
      "Vena pulmonar"
    ],
    "explanation": "La circulación pulmonar comienza cuando el ventrículo derecho impulsa sangre por la arteria pulmonar.",
    "hint": "Busca la salida del corazón hacia los pulmones.",
    "evidence": "Pista E: el nombre del vaso anuncia su destino.",
    "lead": "PUERTA DE SALIDA",
    "data": {}
  },
  {
    "id": "q06",
    "room": 1,
    "kind": "order",
    "prompt": "Ordena las estaciones de la circulación pulmonar, desde el ventrículo derecho hasta la aurícula izquierda.",
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "choices": [
      "Ventrículo derecho",
      "Arteria pulmonar",
      "Capilares pulmonares",
      "Venas pulmonares",
      "Aurícula izquierda"
    ],
    "explanation": "La sangre sale del ventrículo derecho por la arteria pulmonar, llega a capilares de los pulmones y vuelve por venas pulmonares a la aurícula izquierda.",
    "hint": "Sigue las flechas de ida y vuelta; las venas regresan al corazón.",
    "evidence": "Pista F: corazón → pulmones → corazón.",
    "lead": "CIRCUITO MENOR",
    "data": {}
  },
  {
    "id": "q07",
    "room": 1,
    "kind": "multi",
    "prompt": "¿Qué cambios ocurren cuando la sangre atraviesa los capilares de los pulmones?",
    "answer": [
      0,
      3
    ],
    "choices": [
      "Toma oxígeno",
      "Entrega oxígeno a las células musculares",
      "Toma dióxido de carbono de las células del cuerpo",
      "Pierde dióxido de carbono",
      "Pasa directamente a la vena cava"
    ],
    "explanation": "En los pulmones la sangre libera dióxido de carbono y recoge oxígeno. La entrega a los tejidos ocurre después, en la circulación general.",
    "hint": "Compara pulmones con el resto del organismo.",
    "evidence": "Pista G: los pulmones intercambian gases con el exterior.",
    "lead": "INTERCAMBIO PULMONAR",
    "data": {}
  },
  {
    "id": "q08",
    "room": 1,
    "kind": "single",
    "prompt": "Una vena pulmonar se obstruye. ¿Qué tramo queda directamente afectado?",
    "answer": 0,
    "choices": [
      "El retorno desde los pulmones a la aurícula izquierda",
      "La salida de la aorta hacia los tejidos",
      "El paso de la aurícula derecha al ventrículo derecho",
      "El retorno de los tejidos por las venas cavas"
    ],
    "explanation": "Las venas pulmonares conectan los pulmones con la aurícula izquierda.",
    "hint": "¿De dónde viene la sangre que transportan esas venas?",
    "evidence": "Pista H: «pulmonar» no significa necesariamente «sale del corazón».",
    "lead": "REPARACIÓN DE CONDUCTO",
    "data": {}
  },
  {
    "id": "q09",
    "room": 1,
    "kind": "single",
    "prompt": "¿Por qué llamar «circulación menor» al circuito pulmonar no significa que sea menos importante?",
    "answer": 2,
    "choices": [
      "Porque transporta menos sangre siempre",
      "Porque solo tiene vasos diminutos",
      "Porque es el recorrido entre corazón y pulmones, imprescindible para oxigenar la sangre",
      "Porque evita que la sangre pase por el corazón"
    ],
    "explanation": "Menor indica el trayecto corazón-pulmones; es esencial porque allí se toma oxígeno y se pierde dióxido de carbono.",
    "hint": "Interpreta el término «menor» como nombre del trayecto, no como valoración.",
    "evidence": "Pista I: sin esta vuelta la sangre no se oxigenaría adecuadamente.",
    "lead": "EL NOMBRE ENGAÑOSO",
    "data": {}
  },
  {
    "id": "q10",
    "room": 2,
    "kind": "single",
    "prompt": "Al salir del ventrículo izquierdo, ¿qué vaso inicia la distribución hacia el organismo?",
    "answer": 3,
    "choices": [
      "Venas pulmonares",
      "Vena cava inferior",
      "Arteria pulmonar",
      "Arteria aorta"
    ],
    "explanation": "La sangre pasa de la aurícula izquierda al ventrículo izquierdo y sale por la aorta hacia el cuerpo.",
    "hint": "Piensa en la arteria más grande del organismo.",
    "evidence": "Pista J: la gran salida del circuito mayor.",
    "lead": "PUERTA DE DISTRIBUCIÓN",
    "data": {}
  },
  {
    "id": "q11",
    "room": 2,
    "kind": "order",
    "prompt": "Reconstruye la circulación general desde el ventrículo izquierdo hasta la aurícula derecha.",
    "answer": [
      0,
      1,
      2,
      3,
      4,
      5
    ],
    "choices": [
      "Ventrículo izquierdo",
      "Aorta y arterias cada vez menores",
      "Capilares de los tejidos",
      "Venas cada vez mayores",
      "Venas cavas",
      "Aurícula derecha"
    ],
    "explanation": "La aorta se ramifica hasta los capilares; la sangre recoge desechos, regresa por venas y llega a la aurícula derecha por las venas cavas.",
    "hint": "Sigue el recorrido de salida, intercambio y retorno.",
    "evidence": "Pista K: los capilares están entre las arterias y las venas.",
    "lead": "RUTA DEL CIRCUITO MAYOR",
    "data": {}
  },
  {
    "id": "q12",
    "room": 2,
    "kind": "multi",
    "prompt": "¿Qué sucede cuando la sangre pasa por los capilares del resto del cuerpo?",
    "answer": [
      1,
      3
    ],
    "choices": [
      "Recoge oxígeno del aire directamente",
      "Deja oxígeno en los tejidos",
      "Vuelve directamente a los pulmones sin pasar por el corazón",
      "Recoge dióxido de carbono de las células",
      "Se transforma en aire"
    ],
    "explanation": "En los capilares generales la sangre deja oxígeno y recibe dióxido de carbono; el intercambio pulmonar sucede en otro lugar.",
    "hint": "Busca cuál es el sentido de cada intercambio.",
    "evidence": "Pista L: las células consumen oxígeno y producen dióxido de carbono.",
    "lead": "ESTACIÓN CELULAR",
    "data": {}
  },
  {
    "id": "q13",
    "room": 2,
    "kind": "single",
    "prompt": "La sangre acaba de llegar al corazón por una vena cava. ¿En qué cavidad entra?",
    "answer": 0,
    "choices": [
      "Aurícula derecha",
      "Aurícula izquierda",
      "Ventrículo derecho",
      "Ventrículo izquierdo"
    ],
    "explanation": "Las venas cavas desembocan en la aurícula derecha, cerrando el retorno del circuito general.",
    "hint": "Sigue el regreso desde los tejidos.",
    "evidence": "Pista M: venas cavas → aurícula derecha.",
    "lead": "CONTROL DE LLEGADAS",
    "data": {}
  },
  {
    "id": "q14",
    "room": 2,
    "kind": "single",
    "prompt": "Dos vasos llegan al corazón. Uno trae sangre desde los pulmones y otro desde el resto del cuerpo. ¿Qué pareja es correcta?",
    "answer": 1,
    "choices": [
      "Venas cavas → aurícula izquierda; pulmonares → derecha",
      "Venas pulmonares → aurícula izquierda; cavas → aurícula derecha",
      "Arteria aorta → aurícula izquierda; pulmonar → derecha",
      "Venas pulmonares → ventrículo derecho; cavas → izquierdo"
    ],
    "explanation": "El retorno pulmonar entra en la aurícula izquierda; el retorno general llega a la aurícula derecha.",
    "hint": "Relaciona origen y aurícula de destino.",
    "evidence": "Pista N: izquierdo recibe lo que vuelve de los pulmones.",
    "lead": "DOBLE IDENTIDAD",
    "data": {}
  },
  {
    "id": "q15",
    "room": 3,
    "kind": "single",
    "prompt": "Una persona describe la circulación como «cerrada». ¿Qué significa de verdad?",
    "answer": 0,
    "choices": [
      "La sangre se desplaza por el interior de vasos en un circuito continuo",
      "Que no existen puntos de intercambio",
      "Que los vasos nunca pueden dañarse",
      "Que la sangre solo pasa una vez por el corazón"
    ],
    "explanation": "Cerrada significa que la sangre circula por vasos; los intercambios ocurren a través de sus paredes, especialmente en capilares.",
    "hint": "«Cerrada» habla del recorrido, no impide intercambios.",
    "evidence": "Pista O: no equivale a «sin intercambio».",
    "lead": "PRUEBA DE DEFINICIONES",
    "data": {}
  },
  {
    "id": "q16",
    "room": 3,
    "kind": "single",
    "prompt": "¿Por qué la circulación humana se llama «doble»?",
    "answer": 3,
    "choices": [
      "Porque hay dos tipos de glóbulos",
      "Porque cada arteria tiene dos venas",
      "Porque los vasos se duplican en los pulmones",
      "Porque la sangre pasa dos veces por el corazón al completar el recorrido: circuito pulmonar y general"
    ],
    "explanation": "La sangre vuelve al corazón tras ir a pulmones y vuelve a pasar por él para ir al resto del cuerpo.",
    "hint": "Busca los dos circuitos encadenados.",
    "evidence": "Pista P: «dos» hace referencia a dos pasos por el corazón.",
    "lead": "LA CONTRASEÑA DOBLE",
    "data": {}
  },
  {
    "id": "q17",
    "room": 3,
    "kind": "order",
    "prompt": "Empieza en el ventrículo derecho y construye una vuelta completa simplificada hasta volver allí.",
    "answer": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
    ],
    "choices": [
      "Ventrículo derecho (salida inicial)",
      "Pulmones",
      "Aurícula izquierda",
      "Ventrículo izquierdo",
      "Tejidos del cuerpo",
      "Aurícula derecha",
      "Ventrículo derecho (regreso al punto inicial)"
    ],
    "explanation": "Pulmones y tejidos se conectan mediante el paso de la sangre por el corazón; por eso una vuelta completa contiene dos circuitos.",
    "hint": "No saltes del pulmón al cuerpo sin pasar por las cavidades izquierdas.",
    "evidence": "Pista Q: del lado derecho a pulmón y del izquierdo al cuerpo.",
    "lead": "EL GRAN ANILLO",
    "data": {}
  },
  {
    "id": "q18",
    "room": 3,
    "kind": "single",
    "prompt": "Se rompe un vaso sanguíneo y la sangre sale fuera de él. ¿Qué característica de la circulación deja de mantenerse localmente?",
    "answer": 2,
    "choices": [
      "Que sea doble",
      "Que el corazón tenga dos aurículas",
      "Que esté contenida dentro de un circuito cerrado",
      "Que la sangre transporte nutrientes"
    ],
    "explanation": "Al romperse un vaso la sangre puede salir fuera del circuito vascular, perdiéndose su continuidad en esa zona.",
    "hint": "Piensa en lo que significa «cerrada».",
    "evidence": "Pista R: el recorrido deja de estar contenido.",
    "lead": "FUGA EN LA RED",
    "data": {}
  },
  {
    "id": "q19",
    "room": 4,
    "kind": "single",
    "prompt": "Cuando la sangre llega a las aurículas y estas la impulsan a los ventrículos, ¿qué fase ocurre?",
    "answer": 2,
    "choices": [
      "Diástole",
      "Sístole ventricular",
      "Sístole auricular",
      "Circulación mayor"
    ],
    "explanation": "La sístole auricular corresponde a la contracción de las aurículas que empujan la sangre hacia los ventrículos.",
    "hint": "Averigua qué cavidades se contraen.",
    "evidence": "Pista S: el nombre indica la zona que se contrae.",
    "lead": "FASE 1 · AURÍCULAS",
    "data": {}
  },
  {
    "id": "q20",
    "room": 4,
    "kind": "single",
    "prompt": "Los ventrículos se contraen y envían sangre hacia la aorta y la arteria pulmonar. ¿Qué fase es?",
    "answer": 0,
    "choices": [
      "Sístole ventricular",
      "Diástole",
      "Sístole auricular",
      "Intercambio capilar"
    ],
    "explanation": "La sístole ventricular impulsa la sangre desde los ventrículos hacia las arterias de salida.",
    "hint": "El nombre de la fase depende de quién se contrae.",
    "evidence": "Pista T: la contracción de los ventrículos es la pista principal.",
    "lead": "FASE 2 · IMPULSO",
    "data": {}
  },
  {
    "id": "q21",
    "room": 4,
    "kind": "single",
    "prompt": "Después de las contracciones, el corazón se relaja y comienza a llenarse de sangre. ¿Cómo se llama esa fase?",
    "answer": 1,
    "choices": [
      "Sístole auricular",
      "Diástole",
      "Sístole ventricular",
      "Circulación pulmonar"
    ],
    "explanation": "En la diástole el corazón se relaja y la sangre entra desde las venas hacia las aurículas.",
    "hint": "¿Qué ocurre con la tensión muscular del corazón?",
    "evidence": "Pista U: es la fase de relajación.",
    "lead": "FASE 3 · RECARGA",
    "data": {}
  },
  {
    "id": "q22",
    "room": 4,
    "kind": "order",
    "prompt": "Ordena un ciclo simplificado del corazón comenzando cuando las aurículas se contraen.",
    "answer": [
      0,
      1,
      2
    ],
    "choices": [
      "Sístole auricular",
      "Sístole ventricular",
      "Diástole"
    ],
    "explanation": "Primero se impulsa la sangre desde las aurículas, luego desde los ventrículos y finalmente el corazón se relaja para volver a llenarse.",
    "hint": "Asocia cada fase al movimiento de la sangre.",
    "evidence": "Pista V: recibe → envía → descansa.",
    "lead": "SECUENCIA DE CONTRACCIONES",
    "data": {}
  },
  {
    "id": "q23",
    "room": 4,
    "kind": "numeric",
    "prompt": "En un ejercicio se toma como ejemplo 80 latidos por minuto. ¿Cuántos latidos se producen en una hora?",
    "answer": 4800,
    "choices": [],
    "explanation": "80 × 60 = 4800 latidos en una hora. Es un cálculo con una frecuencia de ejemplo, no una valoración de salud.",
    "hint": "En una hora hay 60 minutos.",
    "evidence": "Pista W: 80 por 60.",
    "lead": "LABORATORIO DE NÚMEROS",
    "data": {
      "unit": "latidos",
      "tolerance": 0
    }
  },
  {
    "id": "q24",
    "room": 4,
    "kind": "numeric",
    "prompt": "Con el mismo ejemplo de 80 latidos/min, ¿cuántos latidos se producirían en un día completo?",
    "answer": 115200,
    "choices": [],
    "explanation": "80 × 60 × 24 = 115 200 latidos en un día.",
    "hint": "Un día tiene 24 horas.",
    "evidence": "Pista X: utiliza el resultado de una hora y multiplica por 24.",
    "lead": "REGISTRO 24 HORAS",
    "data": {
      "unit": "latidos",
      "tolerance": 0
    }
  },
  {
    "id": "q25",
    "room": 5,
    "kind": "single",
    "prompt": "El primer ruido del corazón se escucha cuando comienza la sístole ventricular. ¿Qué lo produce según el texto?",
    "answer": 1,
    "choices": [
      "La apertura de las venas cavas",
      "El cierre de las válvulas entre aurículas y ventrículos",
      "El intercambio de oxígeno en los pulmones",
      "El movimiento de los huesos"
    ],
    "explanation": "El primer ruido está asociado al cierre de las válvulas auriculoventriculares al comenzar la sístole ventricular.",
    "hint": "Busca qué estructura evita el retroceso.",
    "evidence": "Pista Y: se cierran unas válvulas cuando los ventrículos empiezan a contraerse.",
    "lead": "EL PRIMER SONIDO",
    "data": {}
  },
  {
    "id": "q26",
    "room": 5,
    "kind": "single",
    "prompt": "¿En qué momento se produce el segundo ruido cardíaco, según las páginas?",
    "answer": 3,
    "choices": [
      "Cuando termina la circulación pulmonar",
      "Durante el intercambio capilar general",
      "Al inicio de la sístole auricular",
      "Al inicio de la diástole"
    ],
    "explanation": "Las páginas sitúan el segundo ruido al inicio de la diástole.",
    "hint": "Recuerda la fase en que el corazón se relaja.",
    "evidence": "Pista Z: es el momento de empezar el llenado.",
    "lead": "EL SEGUNDO SONIDO",
    "data": {}
  },
  {
    "id": "q27",
    "room": 5,
    "kind": "single",
    "prompt": "Una válvula no cierra bien y una parte de la sangre regresa a las aurículas durante la sístole. ¿Cuál es la consecuencia más razonable?",
    "answer": 1,
    "choices": [
      "La circulación deja de necesitar vasos",
      "Se reduce la eficacia del bombeo porque parte de la sangre retrocede",
      "La sangre se convierte en aire",
      "Los ventrículos dejan de existir"
    ],
    "explanation": "Si parte de la sangre retrocede hacia las aurículas, no toda la sangre impulsada avanza en la dirección esperada.",
    "hint": "Valora qué significa que una fracción retroceda.",
    "evidence": "Pista AA: menos volumen avanza hacia su destino en ese latido.",
    "lead": "EL FALLO DE RETORNO",
    "data": {}
  },
  {
    "id": "q28",
    "room": 5,
    "kind": "multi",
    "prompt": "¿Qué pistas sustentan la explicación de por qué un soplo por cierre defectuoso puede dificultar esfuerzos?",
    "answer": [
      0,
      2,
      3
    ],
    "choices": [
      "Parte de la sangre vuelve a las aurículas",
      "Los vasos siempre se rompen",
      "Las válvulas no ajustan correctamente",
      "Puede disminuir la eficacia del bombeo",
      "La aorta deja de existir"
    ],
    "explanation": "Un cierre defectuoso permite el retroceso de sangre durante la sístole y puede reducir la eficacia del bombeo, especialmente cuando el cuerpo necesita más aporte.",
    "hint": "Conecta defecto de válvula → retroceso → menor eficacia.",
    "evidence": "Pista AB: distingue causa, mecanismo y consecuencia.",
    "lead": "ANÁLISIS DE EVIDENCIAS",
    "data": {}
  },
  {
    "id": "q29",
    "room": 6,
    "kind": "single",
    "prompt": "Los pulmones ya oxigenan la sangre, pero no llega oxígeno al resto del cuerpo. ¿Qué tramo conviene investigar primero?",
    "answer": 0,
    "choices": [
      "Salida del ventrículo izquierdo por aorta y arterias de la circulación general",
      "Venas pulmonares que llevan sangre hacia la aurícula izquierda exclusivamente",
      "Intercambio en los capilares pulmonares, que ya funciona",
      "Sístole auricular derecha únicamente"
    ],
    "explanation": "Si el intercambio pulmonar funciona, el problema puede estar en la distribución desde el corazón izquierdo hacia el cuerpo.",
    "hint": "Localiza el tramo posterior a los pulmones.",
    "evidence": "Pista AC: pulmón → aurícula izquierda → ventrículo izquierdo → aorta.",
    "lead": "CASO INTEGRADO 1",
    "data": {}
  },
  {
    "id": "q30",
    "room": 6,
    "kind": "single",
    "prompt": "Tras recorrer los tejidos, la sangre llega a la aurícula derecha. Un compañero dice que debe ir directamente a la aorta. ¿Por qué está equivocado?",
    "answer": 3,
    "choices": [
      "Porque la aorta desemboca en el pulmón",
      "Porque la aurícula derecha se comunica con la izquierda directamente",
      "Porque el dióxido de carbono se elimina en el estómago",
      "Porque antes debe pasar por el ventrículo derecho y los pulmones para realizar el circuito pulmonar"
    ],
    "explanation": "Después de la aurícula derecha viene el ventrículo derecho y la circulación pulmonar, antes de regresar al corazón izquierdo.",
    "hint": "Reconstruye la doble circulación.",
    "evidence": "Pista AD: la siguiente parada no es el circuito general.",
    "lead": "CASO INTEGRADO 2",
    "data": {}
  },
  {
    "id": "q31",
    "room": 6,
    "kind": "multi",
    "prompt": "El equipo de mantenimiento debe explicar cómo trabajan juntos el corazón, los vasos y los intercambios gaseosos. ¿Qué afirmaciones son compatibles?",
    "answer": [
      0,
      1,
      4
    ],
    "choices": [
      "Los ventrículos impulsan la sangre hacia las arterias",
      "Las venas cavas desembocan en la aurícula derecha",
      "En los pulmones la sangre entrega oxígeno y toma dióxido de carbono",
      "La sangre va de los capilares del cuerpo directamente a la aorta",
      "En los capilares del cuerpo la sangre entrega oxígeno y recoge dióxido de carbono"
    ],
    "explanation": "La circulación requiere impulso desde los ventrículos, retorno venoso al corazón e intercambios diferentes en pulmones y tejidos.",
    "hint": "Comprueba cada opción con los dos circuitos.",
    "evidence": "Pista AE: cada circuito hace un intercambio distinto.",
    "lead": "CASO INTEGRADO 3",
    "data": {}
  },
  {
    "id": "q32",
    "room": 6,
    "kind": "order",
    "prompt": "Ordena las cinco pruebas que describen el viaje de una misma porción de sangre desde los pulmones hasta volver a ellos.",
    "answer": [
      0,
      1,
      2,
      3,
      4
    ],
    "choices": [
      "Venas pulmonares → aurícula izquierda",
      "Ventrículo izquierdo → aorta",
      "Capilares del cuerpo → venas cavas",
      "Aurícula derecha → ventrículo derecho",
      "Arteria pulmonar → capilares pulmonares"
    ],
    "explanation": "Se conecta el retorno pulmonar, el bombeo general, el intercambio con los tejidos y la vuelta a la circulación pulmonar.",
    "hint": "Traza el recorrido sin saltarte ninguna conexión entre circuitos.",
    "evidence": "Pista AF: pulmones → corazón izquierdo → cuerpo → corazón derecho → pulmones.",
    "lead": "CASO INTEGRADO 4",
    "data": {}
  },
  {
    "id": "q33",
    "room": 6,
    "kind": "single",
    "prompt": "El informe final dice: «Una contracción intensa garantiza por sí sola el aporte de oxígeno». ¿Qué respuesta demuestra mejor comprensión?",
    "answer": 1,
    "choices": [
      "Sí: la fuerza del latido sustituye al intercambio pulmonar",
      "No: hacen falta oxigenación en pulmones, un recorrido vascular continuo y bombeo coordinado",
      "Sí: el dióxido de carbono se transforma en oxígeno dentro de las venas cavas",
      "No: el corazón no impulsa sangre"
    ],
    "explanation": "Una explicación completa integra intercambio pulmonar, transporte por vasos, flujo coordinado y distribución a las células.",
    "hint": "Integra los distintos sistemas en lugar de aislar una parte.",
    "evidence": "Pista AG: un sistema funciona por interdependencia de sus componentes.",
    "lead": "VEREDICTO FINAL",
    "data": {}
  }
];

window.CHALLENGES.push({
 "id":"q34","room":4,"kind":"single","prompt":"En las páginas se indica que en las personas jóvenes se suelen contar entre 70 y 90 latidos por minuto, aunque depende de cada persona. Si registras 82 latidos/min, ¿qué puedes concluir SOLO con esa información?",
 "answer":2,
 "choices":["Hay un problema cardíaco seguro","82 es imposible porque todos los corazones laten igual","Está dentro del intervalo orientativo de la página, pero ese dato por sí solo no permite hacer un diagnóstico","Los latidos no dependen de la persona"],
 "explanation":"82 está entre 70 y 90. El texto subraya que la frecuencia varía entre personas: un único dato no basta para valorar la salud de alguien.",
 "hint":"Compara 82 con el intervalo y recuerda que depende de cada persona.",
 "evidence":"Un intervalo orientativo no es un diagnóstico.","lead":"LABORATORIO · INTERPRETACIÓN DE DATOS","data":{}
});
