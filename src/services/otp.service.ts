import { Injectable, inject } from '@angular/core';
import { Firestore, doc, setDoc, getDoc, deleteDoc } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class OtpService {
  private firestore = inject(Firestore);

  async generaOtp(email: string): Promise<string> {
    const codice = Math.floor(100000 + Math.random() * 900000).toString();

    await setDoc(doc(this.firestore, `otp/${email}`), {
      codice,
      timestamp: Date.now()
    });

    await fetch('https://tuo-endpoint-invio-email.com/send', {
      method: 'POST',
      body: JSON.stringify({ email, codice }),
      headers: { 'Content-Type': 'application/json' }
    });

    return codice;
  }

  async verificaOtp(email: string, codiceInserito: string): Promise<boolean> {
    const snap = await getDoc(doc(this.firestore, `otp/${email}`));
    if (!snap.exists()) return false;

    const data = snap.data() as any;

    const scaduto = Date.now() - data.timestamp > 5 * 60 * 1000; 
    if (scaduto) {
      await deleteDoc(doc(this.firestore, `otp/${email}`));
      return false;
    }

    const valido = data.codice === codiceInserito;

    if (valido) {
      await deleteDoc(doc(this.firestore, `otp/${email}`));
    }

    return valido;
  }
}
