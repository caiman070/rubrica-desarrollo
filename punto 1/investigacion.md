## a. ¿Qué es un State en React.js y cómo funciona?

El State es un objeto integrado de React que se utiliza para contener datos o información sobre el componente. A diferencia de las props, que son pasadas de padres a hijos y son inmutables para el hijo, el state es privado y está completamente controlado por el componente.

### ¿Cómo funciona?
1.  Reactividad: Cuando el estado de un componente cambia, React detecta este cambio y re-renderiza automáticamente el componente (y sus hijos, si es necesario) para reflejar la nueva información en la interfaz de usuario (UI).
2.  Hook `useState`: En componentes funcionales, el estado se maneja mediante el hook `useState`. Este devuelve un array con dos elementos: el valor actual del estado y una función para actualizarlo.
3.  Asincronía: Las actualizaciones de estado en React pueden ser asíncronas para optimizar el rendimiento.

---

## b. ¿Qué es un manejador de states (State Handlers)?

Un manejador de estado (o state management library) es una herramienta o patrón que ayuda a gestionar el estado de una aplicación, especialmente cuando esta se vuelve compleja.

### ¿Cómo funcionan?
En aplicaciones pequeñas, el estado se puede "subir" (lifting state up) a los componentes padres. Sin embargo, en aplicaciones grandes, esto lleva al prop drilling (pasar props a través de muchos niveles). Los manejadores de estado solucionan esto:
1.  Almacén Central (Store): Crean un lugar único donde reside la verdad de la aplicación.
2.  Acceso Global: Permiten que cualquier componente acceda al estado sin necesidad de pasarlo por props.
3.  Flujo de Datos: Establecen reglas claras sobre cómo se puede leer y cambiar la información (flujo unidireccional).

## c. ¿Qué es Redux?

Redux es una de las librerías más populares y veteranas para el manejo de estado global en JavaScript, basada en la arquitectura Flux.

### Conceptos Clave:
-   Store: El único lugar donde reside el estado de toda la aplicación.
-   Actions: Objetos planos que describen "qué pasó" (ej: `{ type: 'ADD_TODO', text: 'Aprender Redux' }`).
-   Reducers: Funciones puras que toman el estado actual y una acción, y devuelven un nuevo estado.
-   Dispatch: La función que envía una acción al store para provocar un cambio.

## d. ¿Qué es Zustand?

Zustand es una librería de manejo de estado moderna, pequeña, rápida y escalable. Se basa en hooks y simplifica mucho la complejidad que suele traer Redux.

### ¿Cómo funciona?
-   Simplicidad: No requiere envolver la aplicación en "Providers" de forma obligatoria ni crear acciones/reducers complejos.
-   Hook-based: El estado se define mediante un hook personalizado que puedes usar en cualquier parte.
-   Rendimiento: Solo re-renderiza los componentes que están escuchando específicamente a la parte del estado que cambió.
