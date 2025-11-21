import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct } from '../redux/productSlice';
import { type AppDispatch } from '../redux/store';
import {type Product } from '../types/types';
import { useNavigate } from 'react-router-dom';

const CreateProduct: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: Date.now(),
      title,
      price,
      category,
      description,
      image
    };
    dispatch(addProduct(newProduct));
    navigate('/store');
  };

  return (
    <div>
      <h1>Crear Producto</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Título" value={title} onChange={e => setTitle(e.target.value)} required />
        <input type="number" placeholder="Precio" value={price} onChange={e => setPrice(Number(e.target.value))} required />
        <input type="text" placeholder="Categoría" value={category} onChange={e => setCategory(e.target.value)} required />
        <textarea placeholder="Descripción" value={description} onChange={e => setDescription(e.target.value)} required />
        <input type="text" placeholder="URL Imagen" value={image} onChange={e => setImage(e.target.value)} required />
        <button type="submit">Crear</button>
      </form>
    </div>
  );
};

export default CreateProduct;
