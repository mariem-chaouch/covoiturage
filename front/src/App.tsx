// App.tsx
import { Routes, Route } from 'react-router-dom';

import Accueil from './pages/accueil';
import Connexion from './pages/signIn';
import Inscription from './pages/signUp';
import Navbar from './components/navbar';
import Footer from './components/footer';
import Rechercher from './pages/rechercher';
import Publier from './pages/publierann';
import Dashbord from './pages/admin';
import ScrollToTop from './components/ScrollToTop';
 

function App() {

  return (
    <div className="App">
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/signin" element={<Connexion />} />
        <Route path="/signup" element={<Inscription />} />
        <Route path="/rechercher" element={<Rechercher />} />
        <Route path='/publier' element={<Publier/>}/>
        <Route path='/dashbord' element={<Dashbord/>}/>
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
