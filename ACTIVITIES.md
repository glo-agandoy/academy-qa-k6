# 🚀 Ejercicios de K6

Este proyecto contiene una serie de desafíos prácticos para aprender y dominar las pruebas de Performance utilizando **K6**.
Por favor, no hagas uso de la IA, ya que el objetivo de este ejercicio es que aprendas las bases de k6.
Recuerda que para esta actividad puedes hacer uso de la doc de K6: https://grafana.com/docs/k6/latest/

Junto a esta actividad también vamos a practicar GitFlow, para eso tendrás que descargarte el proyecto.
En caso de no tener configurado SSH en este mismo repoisotiro hay un documento
que se llama CONFIG_SSH.md para configurarlo correctamente, ¡CUIDADO! ya que te descargarás la rama principal main, recuerda que cada actividad/ejercicio que hagas
tendrás que hacaerlo en una rama independiente (no uses commit desde el IDE, tiene que ser por comandos, eso os ayudará a entender cómo funcionan),
cada rama que crees tendrá el siguiente formato: nombre-apellidos-título-de-la-actividad, para apoyaros os comparto cómo funciona gitflow: https://globant.udemy.com/course/git-y-github-completo-desde-cero/

## 🟢 Nivel 1 – script en k6

### Objetivo

Ejecutar un script básico de k6 y observar su comportamiento para comprender cómo influyen distintos parámetros en la ejecución.

### Script básico

El script debe incluir los siguientes elementos:

- `http.get`
- `check`
- `sleep`

Ejecuta el script completo y observa la salida que se muestra en la consola.

### Reto rápido

Modifica el script cambiando los siguientes parámetros:

- Número de **VUs** (Virtual Users)
- **Duración** de la prueba
- **URL** del endpoint

### Consigna final

Después de realizar los cambios, explica:

- Qué modificaste
- Qué cambios observaste en los resultados
- Por qué crees que ocurrió ese comportamiento

## 🟡 Nivel 2 – VUs

### Objetivo

Entender cómo simular el comportamiento de usuarios reales mediante distintos tipos de escenarios en k6.

### Actividad

Divide al equipo en grupos y asigna a cada uno un escenario diferente:

- **Tráfico constante**: usuarios logueados que interactúan de forma estable.
- **Pico repentino**: alto volumen de usuarios en poco tiempo (ejemplo: Black Friday 💥).
- **Ramp-up progresivo**: aumento gradual de usuarios a lo largo del tiempo.
- **Usuarios rápidos**: usuarios que entran, realizan dos acciones y se van.

### Trabajo por grupo

Cada grupo debe:

- Diseñar la configuración de `options.scenarios` correspondiente a su escenario.
- Explicar por qué eligió ese modelo de escenario.
- Justificar cómo ese escenario representa un comportamiento real de usuarios.

## 🟠 Nivel 3 – Checks vs Thresholds (la confusión clásica)

### Objetivo

Diferenciar claramente entre **checks** y **thresholds**, evitando mezclar conceptos y entendiendo el rol de cada uno en k6.

### Actividad: Quiz rápido

A partir de los siguientes enunciados, decide si corresponde a un **check** o a un **threshold**:

- “El login debe devolver 200”
- “El 95% de las requests deben responder en menos de 500 ms”
- “No más del 1% de las requests deben fallar”

### Implementación

Una vez clasificados los enunciados:

- Implementa cada uno en un script de k6.
- Usa **checks** para validar respuestas individuales.
- Usa **thresholds** para definir criterios globales de éxito o falla de la prueba.

### Consigna final

Explica brevemente por qué cada caso es un check o un threshold.

## 🟠 Nivel 4 – Test basado en _User Journey_

### Objetivo

Dejar de probar únicamente endpoints aislados (por ejemplo `GET /health`) y comenzar a testear flujos reales de usuario de punta a punta.

### Actividad

Implementa un test que represente el siguiente **flujo real de usuario**:

1. **Login**
2. **Crear un recurso**
3. **Consultar el recurso creado**
4. **Borrar el recurso**

El flujo debe ejecutarse de forma ordenada, simulando el comportamiento real de un usuario.

### Retos

Durante la implementación, asegúrate de:

- Utilizar `group` para organizar y dar claridad al flujo.
- Usar `sleep` de forma coherente para simular el tiempo de espera entre acciones del usuario.
- Pasar datos entre requests (por ejemplo, tokens, IDs o respuestas previas).
- Manejar errores sin romper completamente el test (el flujo debe ser robusto).

### Consigna final

Explica cómo este enfoque mejora la calidad del test frente a pruebas simples de

## Mini-proyecto final 🏁

### Objetivo

Consolidar todos los conceptos vistos durante el taller mediante el diseño y ejecución de un test de performance completo y con sentido real.

### Propuesta

Cada grupo debe definir y ejecutar su propio test, dejando claros los siguientes puntos:

- **Objetivo del test**  
  ¿Qué quieren validar o demostrar con esta prueba?

- **Tipo de carga**  
  (por ejemplo: tráfico constante, picos, ramp-up, user journey, etc.)

- **Métricas clave**  
  Qué métricas son relevantes para evaluar el resultado del test  
  (latencia, errores, throughput, métricas custom, etc.)

- **Conclusiones**  
  Qué aprendieron del test y qué decisiones se podrían tomar a partir de los resultados.

### Presentación

Cada grupo presenta sus resultados como si se los explicara a:

- **Negocio** (impacto, experiencia de usuario, riesgos)
- o **Backend / Tech** (cuellos de botella, performance, estabilidad)

La clave es **traducir los números en decisiones**.

### Bonus ideas ⭐

Opcionales para sumar dificultad o profundidad:

- Comparar ejecución de **k6 local vs k6 Cloud**
- Agregar **métricas custom** (`Trend`, `Counter`, etc.)
- Proponer una **integración con CI/CD** (aunque sea a nivel teórico)
- Simular **datos realistas**  
  (CSV, datos random, usuarios distintos, payloads variables, etc.)
