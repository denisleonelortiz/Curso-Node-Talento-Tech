import "dotenv/config"

import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
    apiKey: process.env.FIREBASE_APIKEY,
    authDomain: process.env.FIREBASE_AUTHDOMAIN,
    projectId: "api-rest-node-js-data-35721",
    storageBucket: process.env.FIREBASE_STORAGEBUCKET,
    messagingSenderId: "722398249509",
    appId: process.env.FIREBASE_APPID
}

//Inicializar Firebase
const app = initializeApp(firebaseConfig)

//Inicializar FireStore
const db = getFirestore(app)

export {db}