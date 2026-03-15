import React, { useState } from 'react';

/**
 * EJEMPLO 1: Contador Simple
 * PARA QUÉ SIRVE: Este ejemplo demuestra el uso básico de useState para manejar datos numéricos. 
 * Es ideal para entender cómo una acción del usuario (clic) puede actualizar el estado y 
 * provocar un re-renderizado automático de la UI.
 */
export const CounterExample = () => {
    const [count, setCount] = useState(0);

    return (
        <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem' }}>
            <h3>Ejemplo 1: Contador</h3>
            <p>Has hecho clic {count} veces</p>
            <button onClick={() => setCount(count + 1)}>Incrementar</button>
            <button onClick={() => setCount(count - 1)}>Decrementar</button>
        </div>
    );
};

/**
 * EJEMPLO 2: Manejo de Inputs (Formularios)
 * PARA QUÉ SIRVE: Sirve para capturar la entrada del usuario en tiempo real. 
 * Se utiliza para mantener sincronizado lo que el usuario escribe en un input con 
 * una variable de estado, permitiendo validar o mostrar la información instantáneamente.
 */
export const InputExample = () => {
    const [name, setName] = useState('');

    return (
        <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem' }}>
            <h3>Ejemplo 2: Input de Texto</h3>
            <input 
                type="text" 
                placeholder="Escribe tu nombre" 
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <p>Hola, {name || 'Invitado'}!</p>
        </div>
    );
};

/**
 * EJEMPLO 3: Toggle (Booleano)
 * PARA QUÉ SIRVE: Se utiliza para alternar entre dos estados (verdadero/falso). 
 * Es el patrón estándar para implementar menús desplegables, modales, pestañas 
 * o cualquier elemento que deba mostrarse u ocultarse condicionalmente.
 */
export const ToggleExample = () => {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem' }}>
            <h3>Ejemplo 3: Mostrar/Ocultar</h3>
            <button onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? 'Ocultar' : 'Mostrar'} Contenido
            </button>
            
            {isVisible && (
                <div style={{ marginTop: '10px', background: '#f0f0f0', padding: '10px' }}>
                    ¡Este contenido es condicional!
                </div>
            )}
        </div>
    );
};

// Componente principal que agrupa los ejemplos
const ReactStateExamples = () => {
    return (
        <div>
            <h1>3 Ejemplos de State en React</h1>
            <CounterExample />
            <InputExample />
            <ToggleExample />
        </div>
    );
};

export default ReactStateExamples;
