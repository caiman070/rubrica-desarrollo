import React from 'react';
import { createSlice, configureStore, PayloadAction } from '@reduxjs/toolkit';
import { Provider, useSelector, useDispatch } from 'react-redux';

/**
 * 1. DEFINICIÓN DEL SLICE (Acciones + Reducers)
 * PARA QUÉ SIRVE: Redux sirve para gestionar el estado global en aplicaciones grandes. 
 * En este ejemplo, el estado del contador puede ser accedido por cualquier componente 
 * de la aplicación sin importar su jerarquía, evitando el "prop drilling".
 * Usamos Redux Toolkit para simplificar la creación de lógica.
 */
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1; // Immer permite mutar el estado de forma segura
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
});

const { increment, decrement, incrementByAmount } = counterSlice.actions;

/**
 * 2. CONFIGURACIÓN DEL STORE
 * El almacén central que contiene todo el estado.
 */
const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});

/**
 * 3. COMPONENTE DE EJEMPLO
 * Consume el estado usando useSelector y dispara acciones con useDispatch.
 */
const CounterComponent = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: '20px', border: '2px solid purple', borderRadius: '8px' }}>
      <h2>Ejemplo de Redux (Redux Toolkit)</h2>
      <p>Valor Global: <strong>{count}</strong></p>
      
      <button onClick={() => dispatch(increment())}>Incrementar</button>
      <button onClick={() => dispatch(decrement())}>Decrementar</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
    </div>
  );
};

/**
 * 4. APP PRINCIPAL
 * Envolvemos el componente con el Provider de react-redux.
 */
const ReduxExample = () => {
  return (
    <Provider store={store}>
      <CounterComponent />
    </Provider>
  );
};

export default ReduxExample;
