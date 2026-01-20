import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Provider } from 'react-redux'
import { store } from './store/store.js'
import { ContextSync1 } from './Context/contextSync1.jsx'
import { ContextAsync1 } from './Context/contextAsync1.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ContextSync1>
        <ContextAsync1>

        <App />
        </ContextAsync1>
      </ContextSync1>
    </Provider>
  </StrictMode>
)
