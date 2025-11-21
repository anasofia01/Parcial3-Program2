import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../redux/store';
import { setProducts, deleteProduct } from '../redux/productSlice';
import { addToCart } from '../redux/cartSlice';
import { type Product } from '../types/types';
import { Link } from 'react-router-dom';

const Store: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items: products } = useSelector((state: RootState) => state.products);
  const user = useSelector((state: RootState) => state.userAuth.user);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch('https://fakestoreapi.com/products?limit=20');
      const data: Product[] = await res.json();
      dispatch(setProducts(data));
    };
    fetchProducts();
  }, [dispatch]);

  const handleDelete = (id: number | string) => {
    dispatch(deleteProduct(id));
  };

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart(product));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Catálogo</h1>
      {user?.role === 'manager' && (
        <Link to="/admin/create">
          <button style={{ marginBottom: '20px' }}>Crear Producto</button>
        </Link>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {products.map(product => (
          <div
            key={product.id}
            style={{
              border: '1px solid',
              padding: '10px',
              width: '200px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ width: '100px', height: '100px', objectFit: 'contain' }}
            />
            <h3>{product.title}</h3>
            <p>${product.price.toFixed(2)}</p>
            <p>{product.category}</p>
            <p>{product.description.slice(0, 50)}...</p>

            {user?.role === 'manager' && (
              <button
                onClick={() => handleDelete(product.id)}
                style={{ marginTop: '10px', color: 'black', border: 'none' }}
              >
                Eliminar
              </button>
            )}

            {user?.role === 'customer' && (
              <button
                onClick={() => handleAddToCart(product)}
                style={{ marginTop: '10px', color: 'black', border: 'none' }}
              >
                Agregar al Carrito
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Store;
