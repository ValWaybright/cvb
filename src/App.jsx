import FormulaireCarte from './components/organisms/FormulaireCarte';
import { Route, Routes } from 'react-router-dom';
import Collection from './page/Collection';
import GalerieCartes from './components/organisms/GalerieCartes';
import Dashboard from "./layout/Dashboard";
import Welcome from "./page/Welcome";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />}>
        <Route index element={<Welcome />} />
        <Route path="/collection" element={<Collection/>}>
          <Route index element={<GalerieCartes />} />
          <Route path="ajouter" element={<FormulaireCarte />} />
          <Route path="modifier/:id" element={<FormulaireCarte />} />
        </Route>
      </Route>
    </Routes>
   
  );
}

export default App;