import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.css';
import {Formcontext , AnnonceData } from './context/publiercontext';
import { Recherchecontext,RechercheData } from './context/rechercheContext';
import { AuthProvider } from './context/authcontext';
const Root = () => {
  const [annonce, setannonce] = useState<AnnonceData[]>([]);
  const [formrech, setformrech] = useState<RechercheData>({
    depart: "",
    arrivee: "",
    date: ""
  });
  return (
    <React.StrictMode>
      <Formcontext.Provider value={{ annonce, setannonce }}>
        <Recherchecontext.Provider value={{formrech,setformrech}}>
          <BrowserRouter>
            <AuthProvider>
              <App />
            </AuthProvider>
          </BrowserRouter>
        </Recherchecontext.Provider>
      </Formcontext.Provider>
    </React.StrictMode>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(<Root />);

// Mesure des performances (facultatif)
reportWebVitals();
