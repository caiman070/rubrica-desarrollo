import { create } from 'zustand';

/*
 * 1. CREACIÓN DEL STORE
 * PARA QUÉ SIRVE: Zustand es una alternativa ligera a Redux para manejar estado global. 
 * Sirve para crear un almacén de datos (store) accesible mediante hooks, eliminando 
 * la necesidad de usar Context Providers y simplificando mucho el flujo de datos.
 * ¡Esto es todo lo que necesitas con Zustand! No hay Providers ni boilerplate complejo.
 * Puedes incluir variables y funciones que actualizan esas variables.
 */
const useStore = create((set) => ({
    bears: 0,
    increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
    removeAllBears: () => set({ bears: 0 }),
    updateBears: (newAmount) => set({ bears: newAmount }),
}));

/**
 * 2. COMPONENTE DE EJEMPLO
 * Simplemente importamos el hook `useStore` y seleccionamos lo que necesitamos.
 */
const BearsCounter = () => {
    // Escuchar solo un valor específico para mejor rendimiento
    const bears = useStore((state) => state.bears);
    const increase = useStore((state) => state.increasePopulation);
    const reset = useStore((state) => state.removeAllBears);

    return (
        <div style={{ padding: '20px', border: '2px solid green', borderRadius: '8px', margin: '1rem 0' }}>
            <h2>Ejemplo de Zustand</h2>
            <p>Población de osos: <strong>{bears}</strong></p>

            <button onClick={increase} style={{ marginRight: '10px' }}>
                Aumentar Población
            </button>
            <button onClick={reset}>
                Resetear
            </button>
        </div>
    );
};

// Componente secundario para demostrar que el estado es global
const Controls = () => {
    const updateBears = useStore((state) => state.updateBears);

    return (
        <div style={{ marginTop: '20px', borderTop: '1px solid #ccc', paddingTop: '10px' }}>
            <p>Control Remoto:</p>
            <button onClick={() => updateBears(10)}>Establecer a 10 osos</button>
        </div>
    );
}

const ZustandExample = () => {
    return (
        <div>
            <BearsCounter />
            <Controls />
        </div>
    );
};

export default ZustandExample;
