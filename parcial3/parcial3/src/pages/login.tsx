import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from "../redux/userSlice";
import { type AppDispatch } from '../redux/store';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [name, setName] = useState('');
  const [role, setRole] = useState<'manager' | 'customer'>('customer');
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(login({ name, role }));
    navigate('/store');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Nombre" value={name} onChange={e => setName(e.target.value)} required />
      <select value={role} onChange={e => setRole(e.target.value as 'manager' | 'customer')}>
        <option value="manager">Manager</option>
        <option value="customer">Customer</option>
      </select>
      <button type="submit">Ingresar</button>
    </form>
  );
};

export default Login;
