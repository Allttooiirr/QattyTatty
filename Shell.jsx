import React, {useState} from 'react'
import {Link, NavLink, useLocation} from 'react-router-dom'
import {Menu, X, Heart, MapPin, Instagram, ArrowUpRight} from 'lucide-react'
const links=[['Меню','/menu'],['Города','/#cities'],['Доставка','/delivery'],['О бренде','/about']]
export function Header({city,cities,setCity,favoritesCount}) {
 const [open,setOpen]=useState(false)
 const loc=useLocation()
 return <header className="header">
  <Link to="/" className="brand"><img src="/assets/qatty-logo.png" alt="Qatty Tatty"/><span>QATTY TATTY</span></Link>
  <nav className={open?'nav nav-open':'nav'}>{links.map(([label,path])=><NavLink key={path} to={path} onClick={()=>setOpen(false)} className={({isActive})=>isActive?'nav-link active':'nav-link'}>{label}</NavLink>)}</nav>
  <div className="header-actions"><label className="current-city"><MapPin size={14}/><select aria-label="Выбрать город" value={city||''} onChange={e=>setCity(e.target.value)}><option value="">Выбрать город</option>{cities.map(c=><option value={c.slug} key={c.slug}>{c.name}</option>)}</select></label><Link className="favorite-link" to="/favorites" aria-label="Избранное"><Heart size={19}/><b>{favoritesCount}</b></Link><button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Меню">{open?<X/>:<Menu/>}</button></div>
 </header>
}
export function Footer(){
 return <footer className="footer"><div className="footer-top"><div><Link to="/" className="footer-brand">QATTY TATTY<span>Сладкие моменты каждый день</span></Link></div><div className="footer-col"><b>Разделы</b><Link to="/menu">Меню</Link><Link to="/delivery">Доставка</Link><Link to="/about">О бренде</Link><Link to="/admin">Для администратора</Link></div><div className="footer-col"><b>Мы в соцсетях</b><a href="https://www.instagram.com/qatty_tatty/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14}/></a><a href="https://www.instagram.com/qattytatty_aqtobe/" target="_blank" rel="noreferrer">Instagram Актобе <ArrowUpRight size={14}/></a></div><div className="footer-col"><b>Контакты</b><a href="tel:+77066996667">+7 706 699 66 67</a><span>Казахстан</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Qatty Tatty</span><span>Официальный сайт сети кафе-кондитерских</span></div></footer>
}
