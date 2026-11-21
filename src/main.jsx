import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router';
import { router } from './router.jsx';
import { TodoProvider } from './state/TodoContext.jsx';
import './index.css';
import { ThemeProvider } from './state/ThemeContext.jsx';
import { Provider } from 'react-redux';
import { store } from './app/store.js'; // <--- Импорт нашего Store

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <TodoProvider>
          <RouterProvider router={router} />
        </TodoProvider>
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);