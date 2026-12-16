---
titulo: Vivienda energía cero
resumen: Una casa de tres plantas en Cúcuta donde cinco superficies de la envolvente generan energía, de la cubierta a las barandillas.
estado: Estudio
ubicacion: Cúcuta, Norte de Santander
tipo: Vivienda unifamiliar
participacion: [Viabilidad, Dimensionamiento, Diseño integrado]
sistema: BIPV en cinco superficies
superficie_m2: 170.7
potencia_kwp: 22.16
generacion_mwh: 19.64
fuente_datos: Hoja de cálculo de Geniez, PVWatts (NREL) y BIMsolar
portada: ./fachada-principal.jpg
portada_alt: Render de la fachada principal de la vivienda al atardecer, con la celosía vertical, el volumen de vidrio de la escalera y el jardín de acceso
galeria:
  - src: ./aerea-cubierta.jpg
    alt: Render aéreo de la vivienda con la cubierta solar sobre la terraza, jardineras y barandillas de vidrio
    pie: Vista aérea. La cubierta de la terraza genera; las barandillas de vidrio rodean las terrazas verdes.
  - src: ./diagrama.jpg
    grupo: Ingeniería
    alt: Diagrama de Geniez con la cubierta de tejas solares, la pérgola de vidrio fotovoltaico de color y los paneles semiflexibles en fachada
    pie: Dónde genera la casa.
  - src: ./interior-escalera.jpg
    alt: Render del interior a doble altura, con la escalera cerrada en vidrio, bambú y la luz natural entrando desde arriba
    pie: La escalera se cierra con vidrio fotovoltaico transparente y sigue dejando pasar la luz.
  - src: ./aerea-fachada.jpg
    alt: Render aéreo de la fachada con la celosía vertical, los balcones con barandilla de vidrio y el estacionamiento cubierto
    pie: Fachada y estacionamiento cubierto, vistos desde arriba.
  - src: ./terraza-piscina.jpg
    alt: Render de la terraza con piscina, porche iluminado y jardín
    pie: La terraza junto a la piscina.
  - src: ./interior-sala.jpg
    alt: Render de la sala y el comedor a doble altura, con piso de mármol y ventanales hacia el jardín
    pie: Sala y comedor a doble altura.
  - src: ./jardin-posterior.jpg
    alt: Render de la fachada posterior desde el jardín
    pie: Fachada posterior desde el jardín.
  - src: ./trayectoria-solar.jpg
    grupo: Ingeniería
    alt: Modelo de la vivienda con la trayectoria solar de Cúcuta dibujada sobre ella
    pie: Trayectoria solar sobre el modelo.
  - src: ./bimsolar.jpg
    grupo: Ingeniería
    alt: Modelo BIMsolar de la vivienda con 22,2 kWp, 170,7 metros cuadrados de módulos y 23.928 kWh de generación
    pie: Modelo energético en BIMsolar.
  - src: ./calculo.jpg
    grupo: Ingeniería
    alt: Hoja de cálculo de generación por superficie y simulación PVWatts para Cúcuta
    pie: Cálculo por superficie y simulación PVWatts.
superficies:
  - { nombre: Fachada costado oeste, tecnologia: Panel flexible CIGS thin film, kwp: 3.30, mwh: 2.19 }
  - { nombre: Cubierta terraza, tecnologia: Teja solar, kwp: 5.04, mwh: 6.656 }
  - { nombre: Escalera, tecnologia: Vidrio BIPV transparente CdTe, kwp: 5.40, mwh: 3.477 }
  - { nombre: Barandillas, tecnologia: Vidrio BIPV opaco, kwp: 5.32, mwh: 3.027 }
  - { nombre: Pérgola costado sur, tecnologia: Vidrio BIPV de color, kwp: 3.10, mwh: 4.29 }
orden: 1
destacado: true
---

## El reto

Llevar una vivienda de tres plantas al balance energético cero sin llenar la cubierta de paneles ni cambiar la arquitectura: la casa conserva sus terrazas verdes, su celosía vertical y sus barandillas de vidrio.

## La solución

En lugar de buscar una sola superficie grande, el estudio reparte la generación por toda la envolvente. Cada elemento lleva la tecnología que mejor encaja con su función: teja solar en la cubierta de la terraza, vidrio transparente en la escalera para que siga entrando luz, vidrio opaco en las barandillas, vidrio de color en la pérgola sur y paneles flexibles de capa fina en la fachada oeste.

A 7,93° de latitud norte, el sol de Cúcuta pasa casi vertical buena parte del año. Por eso las caras verticales también cuentan, y la suma de las cinco supera lo que daría la cubierta sola.

## Cómo se calculó

Cada superficie se dimensionó con su orientación e inclinación reales. La generación se simuló en PVWatts (NREL) con datos meteorológicos de Cúcuta y unas pérdidas del sistema del 17,18 %, y se contrastó con un modelo completo en BIMsolar, que da 22,2 kWp sobre 170,7 m² de módulos y 23.928 kWh al año.
