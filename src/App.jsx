// src/App.jsx
import './App.css';
import Header from './Componentes/Header/header';
import Body from './Componentes/Body/body';

// ⬇️ Usa el que coincide con el nombre real del archivo:
// Si el archivo es "Footer.jsx" (recomendado):
import Footer from './Componentes/Footer/footer';
// Si tu archivo se llama "footer.jsx", usa esta (y borra la de arriba):
// import Footer from './Componentes/Footer/footer';

import Foot from './Componentes/Foot/foot';
import ProjectDetail from './pages/ProjectDetail.jsx';
import { Routes, Route } from 'react-router-dom';

// Opcional: solo si querés cargar el CSS global aquí.
// Si ya lo hacés en main.jsx, podés borrar esta línea.
import './index.css';

export default function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<><Body /><Footer /></>} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="*" element={<div style={{ padding: 20 }}>Página no encontrada</div>} />
      </Routes>

      <Foot />
    </>
  );
}
