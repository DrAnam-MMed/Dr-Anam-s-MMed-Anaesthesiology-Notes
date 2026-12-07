import { useEffect, useState } from 'react';
import { doc, getDoc, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../utils/firebase';

const VISITOR_DOC_PATH = 'siteStats/visitors';
const SESSION_FLAG_KEY = 'anam_hero_visit_recorded_v1';

let inFlightVisitPromise: Promise<number | null> | null = null;

async function fetchOrIncrementVisitors(): Promise<number | null> {
  const visitorsRef = doc(db, 'siteStats', 'visitors');

  let alreadyCounted = false;
  try {
    alreadyCounted = window.sessionStorage.getItem(SESSION_FLAG_KEY) === '1';
  } catch {
    alreadyCounted = false;
  }

  if (alreadyCounted) {
    try {
      const snap = await getDoc(visitorsRef);
      if (snap.exists()) {
        const value = snap.data()?.totalVisits;
        return typeof value === 'number' && Number.isFinite(value) ? value : null;
      }
      return null;
    } catch (error) {
      if (error instanceof Error && error.message.toLowerCase().includes('permission')) {
        handleFirestoreError(error, OperationType.GET, VISITOR_DOC_PATH);
      }
      return null;
    }
  }

  try {
    window.sessionStorage.setItem(SESSION_FLAG_KEY, '1');
  } catch {
    // ignore storage restriction
  }

  try {
    const updatedCount = await runTransaction(db, async (tx) => {
      const snap = await tx.get(visitorsRef);
      if (!snap.exists()) {
        tx.set(visitorsRef, {
          totalVisits: 1,
          updatedAt: serverTimestamp(),
        });
        return 1;
      }

      const rawCurrent = snap.data()?.totalVisits;
      const current =
        typeof rawCurrent === 'number' && Number.isInteger(rawCurrent) && rawCurrent >= 1
          ? rawCurrent
          : 0;
      const nextCount = current + 1;
      tx.update(visitorsRef, {
        totalVisits: nextCount,
        updatedAt: serverTimestamp(),
      });
      return nextCount;
    });

    return updatedCount;
  } catch (error) {
    try {
      window.sessionStorage.removeItem(SESSION_FLAG_KEY);
    } catch {
      // ignore storage restriction
    }
    if (error instanceof Error && error.message.toLowerCase().includes('permission')) {
      handleFirestoreError(error, OperationType.WRITE, VISITOR_DOC_PATH);
    }
    return null;
  }
}

export function useVisitorCounter(): { visitorCount: number | null; loading: boolean } {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!inFlightVisitPromise) {
      inFlightVisitPromise = fetchOrIncrementVisitors();
    }

    inFlightVisitPromise
      .then((count) => {
        if (active) {
          setVisitorCount(count);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return { visitorCount, loading };
}
