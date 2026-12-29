---
title: El fallo que vi en mi web desde el móvil
description: Abrí mi propia web en el iPhone y el menú se veía mezclado con la página. Qué pasaba, cómo se arregló y qué me llevo.
date: 2026-12-29
tags: [Web, Aprendizaje, IA]
draft: false
---

Hace unos días abrí mi web, **ikerroque.com**, desde el móvil. Toqué el menú y el panel no tapaba la página: los enlaces (Sobre mí, Proyectos, Habilidades…) salían montados encima del texto y de las fotos. Ilegible.

En el ordenador no me había dado cuenta. Desde el móvil se veía nada más abrir el menú.

## Qué pasaba

La barra de arriba de la web tiene un efecto de cristal, un desenfoque suave del contenido que pasa por detrás. Ese efecto, por cómo funcionan los navegadores, hacía que el panel del menú solo midiera lo mismo que la barra. El resto del menú se quedaba sin fondo y se mezclaba con la página.

## Cómo se arregló

Lo revisé con Claude, que uso como copiloto para programar la web. La solución fue quitar ese efecto solo mientras el menú está abierto, para que el panel ocupe toda la pantalla, y comprobarlo simulando un iPhone antes de publicarlo.

## Lo que me llevo

- **Revisa tu web en tu propio móvil**, no solo en el ordenador ni en una vista previa. Mucha gente que llegue desde LinkedIn o Instagram lo hará desde el teléfono.
- **Un detalle visual puede romper una función entera.** El efecto de cristal quedaba bonito, pero dejaba el menú inservible.
- **Usar IA no te quita de mirar.** El fallo lo vi yo; la IA me ayudó a entender por qué pasaba y a arreglarlo rápido.
