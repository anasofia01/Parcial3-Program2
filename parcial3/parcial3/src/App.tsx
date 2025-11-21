import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from './redux/store';
import Login from './pages/login';
import Store from './pages/storeCatalogo';
import CreateProduct from './pages/createProduct';
import Cart from './pages/cart';
import "./App.css"

const App: React.FC = () => {
  const user = useSelector((state: RootState) => state.userAuth.user);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/store" element={<Store />} />

        <Route
          path="/admin/create"
          element={
            user?.role === 'manager' ? <CreateProduct /> : <Navigate to="/store" replace />
          }
        />

        <Route
          path="/cart"
          element={
            user?.role === 'customer' ? <Cart /> : <Navigate to="/store" replace />
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
