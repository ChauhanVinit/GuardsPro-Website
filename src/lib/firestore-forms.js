import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { getFirestoreDb } from '@/lib/firebase';

const CONTACT_COLLECTION = 'guardspro-contacts';
const brand = process.env.NEXT_PUBLIC_FORM_BRAND?.trim() || 'guardspro';

function getContactCollectionName() {
  if (brand !== 'guardspro' && brand !== CONTACT_COLLECTION) {
    throw new Error(
      `Invalid form brand "${brand}" for GuardsPro. Use NEXT_PUBLIC_FORM_BRAND=guardspro.`,
    );
  }

  return CONTACT_COLLECTION;
}

export async function submitContactForm(formData) {
  const db = getFirestoreDb();

  return addDoc(collection(db, getContactCollectionName()), {
    name: formData.fullName.trim(),
    email: formData.email.trim().toLowerCase(),
    company: formData.company.trim(),
    phone: formData.phone.trim(),
    position: formData.position.trim(),
    message: formData.message.trim(),
    consent: Boolean(formData.consent),
    createdAt: Timestamp.now(),
  });
}
