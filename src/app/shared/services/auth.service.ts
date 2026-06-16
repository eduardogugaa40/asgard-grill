import { Injectable } from '@angular/core';
import { Auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, authState, User as FirebaseUser } from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc, updateDoc } from '@angular/fire/firestore';
import { Observable, from } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import { User, Card } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  user$: Observable<User | null>;

  constructor(private auth: Auth, private firestore: Firestore) {
    this.user$ = authState(this.auth).pipe(
      switchMap(fbUser => {
        if (!fbUser) return [null];
        return from(getDoc(doc(this.firestore, 'users', fbUser.uid))).pipe(
          map(snap => snap.exists() ? { uid: snap.id, ...snap.data() } as User : null)
        );
      })
    );
  }

  async login(email: string, password: string): Promise<User | null> {
    const cred = await signInWithEmailAndPassword(this.auth, email, password);
    const snap = await getDoc(doc(this.firestore, 'users', cred.user.uid));
    if (snap.exists()) return { uid: snap.id, ...snap.data() } as User;
    return null;
  }

  async register(data: { name: string; email: string; password: string; phone: string; cpf: string; address: string }): Promise<void> {
    const cred = await createUserWithEmailAndPassword(this.auth, data.email, data.password);
    const user: User = {
      uid: cred.user.uid,
      name: data.name,
      email: data.email,
      phone: data.phone,
      cpf: data.cpf,
      address: data.address,
      role: 'customer',
      createdAt: new Date()
    };
    await setDoc(doc(this.firestore, 'users', cred.user.uid), user);
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
  }

  async getCurrentUser(): Promise<User | null> {
    const fbUser = this.auth.currentUser;
    if (!fbUser) return null;
    const snap = await getDoc(doc(this.firestore, 'users', fbUser.uid));
    if (snap.exists()) return { uid: snap.id, ...snap.data() } as User;
    return null;
  }

  async updateProfile(uid: string, data: Partial<User>): Promise<void> {
    await updateDoc(doc(this.firestore, 'users', uid), data as any);
  }

  async addCard(uid: string, card: Omit<Card, 'id'>): Promise<void> {
    const userRef = doc(this.firestore, 'users', uid);
    const snap = await getDoc(userRef);
    const current: Card[] = snap.exists() ? (snap.data()['cards'] || []) : [];
    const newCard: Card = { ...card, id: Date.now().toString() };
    await updateDoc(userRef, { cards: [...current, newCard] } as any);
  }

  async removeCard(uid: string, cardId: string): Promise<void> {
    const userRef = doc(this.firestore, 'users', uid);
    const snap = await getDoc(userRef);
    const current: Card[] = snap.exists() ? (snap.data()['cards'] || []) : [];
    await updateDoc(userRef, { cards: current.filter(c => c.id !== cardId) } as any);
  }

  get currentFirebaseUser(): FirebaseUser | null {
    return this.auth.currentUser;
  }
}
