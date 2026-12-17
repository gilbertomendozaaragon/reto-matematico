# Reto Matemático

[Entrar a la práctica](https://gilbertomendozaaragon.github.io/reto-matematico/)

Repaso de concurso con 65 ejercicios de álgebra y 16 de geometría y trigonometría. Las opciones se mezclan en cada práctica. La calificación se hace en el dispositivo y el avance de la sesión se conserva en el navegador. No se piden datos personales.

## Cómo practicar

1. Puedes empezar directamente o elegir **Nueva práctica** para filtrar la materia, el tema y el número de ejercicios.
2. Selecciona una respuesta y pulsa **Calificar respuesta**. Después puedes abrir **Ver procedimiento**. La lupa amplía la fórmula o la figura.
3. Usa **Marcar** para guardar una pregunta dentro de tu práctica. **Ver todos** abre el mapa de ejercicios.
4. En **Resultados** revisa los aciertos por tema y elige si quieres repetir los errores, las preguntas marcadas o la práctica completa. Una práctica nueva reemplaza la anterior.

El porcentaje de avance usa el total de la práctica. El porcentaje de aciertos considera únicamente las preguntas calificadas. Es una herramienta de autoevaluación. El código y las claves son públicos.

## Cómo incorporar otra hoja

La colección está separada de la interfaz. Se puede enviar al responsable del sitio otra foto o un PDF para su digitalización, verificación matemática y publicación en la misma dirección.

1. Transcribe cada reactivo en [banco.js](banco.js) en un bloque de texto de `HOJAS`. Reutiliza el encabezado de un tema o agrega uno con el formato de abajo.
2. Conserva identificadores únicos. La letra de materia junto con el número original identifica al ejercicio. Para continuar la numeración de este banco corresponden A66 y G17. No reasignes números publicados.
3. Escribe las cuatro opciones en el orden de la hoja digitalizada y usa la última columna para indicar la clave en ese orden. La aplicación se ocupa de mezclar las respuestas.
4. Añade los pasos de resolución, comprueba la respuesta y revisa las figuras en pantalla grande y pequeña. Los temas y los contadores se actualizan a partir de los datos.
5. Publica los cambios en la rama `main`. Los alumnos que tengan una práctica en curso podrán ver las incorporaciones al elegir **Nueva práctica** después de recargar la página.

```text
# A|Tema|Instrucción
número|expresión|opción A|opción B|opción C|opción D|clave
- Primer paso con $fórmula$.
- Segundo paso y resultado.
! Aclaración opcional.
```

Usa `A` para álgebra o `G` para geometría. Los sistemas se escriben con una ecuación por renglón separadas por `;` dentro del mismo campo. Para un dibujo, usa la referencia `@gN` en lugar de la expresión y añade en [figuras.js](figuras.js) su descripción, trazos, etiquetas y líneas auxiliares. Las fórmulas admiten potencias, subíndices, `\frac{a}{b}`, `\sqrt[n]{x}`, logaritmos y razones trigonométricas. Se representan con MathML.

## Criterios de revisión

- Álgebra 18 mantiene el signo negativo del término cuadrático y las cuatro opciones digitalizadas. El resultado correcto no está en ellas, por lo que se admite la opción adicional «Ninguna coincide» (clave E). El procedimiento incluye el cociente y el residuo.
- Álgebra 19 pide la forma más simplificada. La solución explica la equivalencia con una forma intermedia.
- Las figuras son esquemáticas. Cuando las opciones de geometría tienen valores truncados o aproximados, se usa la alternativa más cercana y se explica la diferencia.

## Archivos y licencias

Este sitio estático funciona con los archivos de este directorio, sin compilación ni bibliotecas externas. Abre `index.html` en un navegador actual para probarlo. El contenido matemático se procesa en [contenido.js](contenido.js). La interacción y la calificación están en [app.js](app.js).

Tipografías incluidas en el sitio mediante subconjuntos de [DM Sans](OFL.txt) y [Latin Modern Math](LICENCIA.txt).

