import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Main from "./components/Main";
import CategoryList from "./pages/CategoryList";
import ItemListContainer from "./containers/ItemListContainer";
import ElectronicaPage from "./pages/ElectronicaPage";
import RopaPage from "./pages/RopaPage";
import HogarPage from "./pages/HogarPage";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Main />} />

          <Route
            path="/productos"
            element={<ItemListContainer vista="todos" />}
          />

          <Route path="/categorias" element={<CategoryList />} />

          <Route path="/electronica" element={<ElectronicaPage />} />

          <Route path="/ropa" element={<RopaPage />} />

          <Route path="/hogar" element={<HogarPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
