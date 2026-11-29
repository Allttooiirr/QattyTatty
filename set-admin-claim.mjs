// Запуск: GOOGLE_APPLICATION_CREDENTIALS=./service-account.json ADMIN_UID=<firebase-auth-uid> node scripts/set-admin-claim.mjs
// Сервисный ключ храните локально и никогда не загружайте в GitHub.
import admin from 'firebase-admin'
const uid = process.env.ADMIN_UID
if (!uid) throw new Error('Укажите ADMIN_UID — UID пользователя Firebase Authentication.')
admin.initializeApp({credential:admin.credential.applicationDefault()})
await admin.auth().setCustomUserClaims(uid,{admin:true})
console.log(`Для ${uid} установлен custom claim admin=true. Выйдите и войдите в админ-панель заново.`)
