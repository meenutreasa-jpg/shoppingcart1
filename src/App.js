import logo from './logo.svg';
import './App.css';
import AddProduct from './components/AddProduct';
import ProductSearch from './components/ProductSearch';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ViewProduct from './components/ViewProduct';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AddProduct />} />
        <Route path="/search" element={<ProductSearch />} />
        <Route path="/view" element={<ViewProduct />} />
      </Routes>
    </BrowserRouter>

  );
}

export default App;
