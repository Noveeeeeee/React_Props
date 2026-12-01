import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

1. Il pulsante «Riavvia»
SchedaServer riceve i dati ma non può modificarli. Il valore online deve essere cambiato da App, che gestisce i dati. Mancano ancora useState e la gestione degli eventi (onClick).
2. Lo stato calcolato due volte
Non può esserci una differenza perché entrambi usano la stessa funzione statoServer e le stesse regole. Quindi il numero di schede rosse corrisponde sempre al numero indicato in «Critici».
3. Chi riceve cosa
BadgeStato riceve solo stato perché gli basta sapere se il server è OK, critico, offline o in attenzione. Così è più semplice e riutilizzabile, senza ricevere dati inutili.
