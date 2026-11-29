import { products as seedProducts, categories as seedCategories, cities as seedCities, branches as seedBranches, deliveryLinks as seedDelivery } from './seed'
import { collection, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore'
import { db, firebaseConfigured } from './firebase'

const readCollection = async (name, fallback) => {
 if (!firebaseConfigured) return fallback
 try {
  const snap = await getDocs(collection(db, name))
  if (snap.empty) return fallback
  const remote = snap.docs.map(d => ({id:d.id, ...d.data()}))
  if (name === 'categories') return remote
  const keyOf = item => item.id || item.slug || item.name
  const byId = new Map(fallback.map(item => [keyOf(item), item]))
  remote.forEach(item => { const key = keyOf(item); byId.set(key, {...(byId.get(key)||{}), ...item}) })
  return [...byId.values()]
 } catch (e) { console.error(`Ошибка чтения ${name}`, e); return fallback }
}
export async function loadStoreData() {
 const [products,categories,cities,branches,promotions] = await Promise.all([
  readCollection('products', seedProducts), readCollection('categories', seedCategories.map((name,i)=>({id:String(i),name}))),
  readCollection('cities', seedCities), readCollection('branches', seedBranches), readCollection('promotions', [])
 ])
 return {products,categories:categories.map(c=>typeof c==='string'?c:c.name),cities,branches,promotions}
}
export async function saveRecord(collectionName, id, data) {
 if (!firebaseConfigured) throw new Error('Firebase не настроен. Заполните .env.local.')
 await setDoc(doc(db, collectionName, id), data, {merge:true})
}
export async function removeRecord(collectionName,id) {
 if (!firebaseConfigured) throw new Error('Firebase не настроен.')
 await deleteDoc(doc(db,collectionName,id))
}
