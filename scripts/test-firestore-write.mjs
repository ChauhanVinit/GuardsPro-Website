import { config } from 'dotenv';
import { initializeApp } from 'firebase/app';
import { addDoc, collection, getFirestore, Timestamp } from 'firebase/firestore';

config({ path: '.env.local' });

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const projectType = process.env.NEXT_PUBLIC_FORM_BRAND?.trim();

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const payload = {
  name: 'Test User',
  email: 'test@example.com',
  company: 'Test Co',
  companySize: '',
  phone: '1234567890',
  message: 'Test message',
  position: 'Manager',
  createdAt: Timestamp.now(),
};

const collectionName = projectType === 'plaza-protect' ? 'plaza-protect-contacts' : 'guardspro-contacts';

console.log('Project:', firebaseConfig.projectId);
console.log('Collection:', collectionName);
console.log('Payload keys:', Object.keys(payload));

try {
  const ref = await addDoc(collection(db, collectionName), payload);
  console.log('SUCCESS - doc id:', ref.id);
} catch (error) {
  console.error('FAILED:', error.code, error.message);
}
