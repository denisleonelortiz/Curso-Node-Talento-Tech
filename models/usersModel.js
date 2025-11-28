import { db } from "../data/data.js";
import { getDocs, getDoc, collection } from "firebase/firestore";

const usersCollection = collection(db, "users")

export const getAllUsers = async () => {
    const querySnapshot = await getDocs(usersCollection)
    const users = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }))

    return users
}