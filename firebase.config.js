import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
    apiKey: 'AIzaSyCS7aIhEdKtqVPp2rfjB1sUiWUPyrLbe0o',
    authDomain: 'elva-beede.firebaseapp.com',
    projectId: 'elva-beede',
    storageBucket: 'elva-beede.firebasestorage.app',
    messagingSenderId: '236048607369',
    appId: '1:236048607369:android:c15c92c2ba29977b163e58',
    databaseURL: 'https://elva-beede-default-rtdb.firebaseio.com',
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

export { auth, database };
export default auth;

