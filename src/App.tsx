// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Header from './containers/Header';
import GlobalStyles from './styles/GlobalStyles';

import LoginRegister from './pages/LoginRegister';

const App: React.FC = () => {
  return (
    <Router>
      <GlobalStyles />
      <Header />

      <main style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path='/login' element={<LoginRegister />} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;
