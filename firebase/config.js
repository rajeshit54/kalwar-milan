import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyD8ZRIiWBe4bSqBLAkdARt6X86cymnD1o4',
  authDomain: 'kalwar-milan.firebaseapp.com',
  projectId: 'kalwar-milan',
  storageBucket: 'kalwar-milan.firebasestorage.app',
  messagingSenderId: '412629492834',
  appId: '1:412629492834:web:4b0921e4a0b85880f7dd3b'
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)