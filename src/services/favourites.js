import { doc, onSnapshot, setDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { db } from '../firebase.js'

// Live list of this user's favourite item ids.
export function subscribeToFavourites(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'favourites', uid),
    (snap) => onData(snap.exists() ? (snap.data().itemIds ?? []) : []),
    onError,
  )
}

// merge: true creates the document the first time, and keeps other fields after that.
export function addFavourite(uid, itemId) {
  return setDoc(doc(db, 'favourites', uid), { itemIds: arrayUnion(itemId) }, { merge: true })
}

export function removeFavourite(uid, itemId) {
  return setDoc(doc(db, 'favourites', uid), { itemIds: arrayRemove(itemId) }, { merge: true })
}