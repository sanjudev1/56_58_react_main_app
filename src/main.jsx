import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import 'bootstrap/dist/css/bootstrap.min.css';
import "./index.css"
import { BrowserRouter, Routes, Route } from "react-router";
import App from './App.jsx';
import PageNotFound from "./components/PageNotFound.jsx"
import About from "./components/About.jsx"
import Recipe from './components/Recipe.jsx';
import TemplateDemo from './components/Timeline.jsx';
import { PrimeReactProvider } from "primereact/api";
createRoot(document.getElementById('root')).render(
  <StrictMode>
     <PrimeReactProvider value={{ unstyled: false }}>
      <BrowserRouter> 
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/about" element={<About />} />
      <Route path="/recipe/:id" element={<Recipe />} />
      <Route path="*" element={<TemplateDemo />} />
    </Routes>
  </BrowserRouter>,
    </PrimeReactProvider>
  </StrictMode>,
)
