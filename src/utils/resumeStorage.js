const DB_NAME = 'karan_portfolio_db';
const STORE_NAME = 'assets';
const RESUME_KEY = 'custom_resume_image';
const FALLBACK_LS_KEY = 'karan_portfolio_resume_image';

function openDatabase() {
    return new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') {
            reject(new Error('IndexedDB unavailable'));
            return;
        }
        const request = indexedDB.open(DB_NAME, 1);
        request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

export async function saveResumeToBrowser(dataUrl) {
    try {
        const db = await openDatabase();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).put(dataUrl, RESUME_KEY);
            tx.oncomplete = resolve;
            tx.onerror = () => reject(tx.error);
        });
        db.close();
        return true;
    } catch {
        try {
            localStorage.setItem(FALLBACK_LS_KEY, dataUrl);
            return true;
        } catch {
            return false;
        }
    }
}

export async function loadResumeFromBrowser() {
    try {
        const db = await openDatabase();
        const result = await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const req = tx.objectStore(STORE_NAME).get(RESUME_KEY);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error);
        });
        db.close();
        if (result) return result;
    } catch {
        // Fall through to localStorage
    }

    try {
        return localStorage.getItem(FALLBACK_LS_KEY) || null;
    } catch {
        return null;
    }
}
