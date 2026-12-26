import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/backend/firebase/admin';
import { quienLlama, puedeVerCorreo } from '@/backend/portal/autorizar';

export async function POST(req: NextRequest) {
  try {
    if (!db) {
      return NextResponse.json({ error: 'Firebase Admin no está inicializado' }, { status: 500 });
    }

    const quien = await quienLlama(req);
    if (!quien || quien.tipo !== 'cliente') {
      return NextResponse.json({ error: 'Inicia sesión para continuar' }, { status: 401 });
    }
    const body = await req.json();
    const {
      referralName,
      referralPhone,
      referralEmail,
      visaType,
      referrerName,
    } = body;
    // Quien recomienda es siempre la persona con la sesión abierta.
    const referrerId = quien.uid;
    const referrerEmail = quien.email;

    if (!referralName || !referralPhone) {
      return NextResponse.json({ error: 'El nombre y teléfono del referido son requeridos' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const docRef = db.collection('referrals').doc();

    const referralData = {
      id: docRef.id,
      referralName: String(referralName).trim(),
      referralPhone: String(referralPhone).trim(),
      referralEmail: referralEmail ? String(referralEmail).trim().toLowerCase() : '',
      visaType: visaType === 'B-2' ? 'B-2' : 'F-1',
      referrerId: referrerId ? String(referrerId).trim() : '',
      referrerName: referrerName ? String(referrerName).trim() : 'Cliente Registrado',
      referrerEmail: referrerEmail ? String(referrerEmail).trim().toLowerCase() : '',
      status: 'pendiente', // 'pendiente' | 'contactado' | 'proceso_iniciado' | 'pagado' | 'descartado'
      rewardPaid: false,
      rewardAmount: 50,
      notes: '',
      createdAt: now,
      updatedAt: now,
    };

    await docRef.set(referralData);

    return NextResponse.json({ success: true, referral: referralData });
  } catch (error: any) {
    console.error('Error saving referral:', error);
    return NextResponse.json({ error: error?.message || 'Error al registrar el referido' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    if (!db) {
      return NextResponse.json({ referrals: [] });
    }

    // Cada cliente ve solo sus propios referidos.
    const quien = await quienLlama(req);
    if (!quien || quien.tipo !== 'cliente') {
      return NextResponse.json({ referrals: [] }, { status: 401 });
    }
    const userId = quien.uid;
    const userEmail = quien.email;

    if (!userId && !userEmail) {
      return NextResponse.json({ referrals: [] });
    }

    let query: FirebaseFirestore.Query = db.collection('referrals');

    if (userId) {
      query = query.where('referrerId', '==', userId);
    } else if (userEmail) {
      query = query.where('referrerEmail', '==', userEmail.toLowerCase().trim());
    }

    const snap = await query.get();
    const referrals: any[] = [];
    snap.forEach((doc) => {
      referrals.push({ id: doc.id, ...doc.data() });
    });

    // Sort by createdAt desc
    referrals.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

    return NextResponse.json({ referrals });
  } catch (error: any) {
    console.error('Error fetching client referrals:', error);
    return NextResponse.json({ referrals: [] });
  }
}
