import React from 'react'
import {Link} from 'react-router-dom'
import {Heart, ArrowUpRight} from 'lucide-react'
export default function ProductCard({product,favorite,onToggle,city}) {
 return <article className="product-card">
  <Link to={`/menu/${product.id}`} className="product-image"><img src={product.image} alt={product.name} loading="lazy"/>{product.isNew&&<span className="image-tag">Новинка</span>}<span className="image-arrow"><ArrowUpRight size={18}/></span></Link>
  <div className="product-meta"><span>{product.category}</span><button className={favorite?'heart-btn chosen':'heart-btn'} onClick={()=>onToggle(product.id)} aria-label="Добавить в избранное"><Heart size={17} fill={favorite?'currentColor':'none'}/></button></div>
  <Link to={`/menu/${product.id}`} className="product-name">{product.name}</Link>
  <div className="product-bottom"><strong>{city?(product.cityPrices?.[city]?`${Number(product.cityPrices[city]).toLocaleString('ru-RU')} ₸`:'Цена уточняется'):'Выберите город'}</strong><span>Подробнее ↗</span></div>
 </article>
}
