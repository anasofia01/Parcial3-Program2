import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../redux/store';
import { removeFromCart, clearCart } from '../redux/cartSlice';

const Cart: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items } = useSelector((state: RootState) => state.cart);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Carrito de Compras</h1>

      {items.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {items.map(item => (
              <li key={item.id} style={{ marginBottom: '15px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <strong>{item.title}</strong> - ${item.price.toFixed(2)}
                  </div>
                  <button
                    style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <h2>Total: ${total.toFixed(2)}</h2>

          <button
            style={{ marginTop: '10px', padding: '10px 20px', background: 'green', color: 'white', border: 'none', cursor: 'pointer' }}
            onClick={() => dispatch(clearCart())}
          >
            Finalizar Compra
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
