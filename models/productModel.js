// import fs from "fs"
// import path from "path"

// const __dirname = import.meta.dirname
// const dataPath = path.join(__dirname, "../data/products.json")

// export const getAllProducts = ()=> {
//     const data = fs.readFileSync(dataPath, 'utf-8')
//     return JSON.parse(data)
// }

// export const getProductById = (id)=> {
//     const allProducts = getAllProducts()
//     const product = allProducts.find(product => product.id == id)
//     return product
// }

// export const getProductByCategory = (category, state)=> {
//     const allProducts = getAllProducts()
//     const product = allProducts.find(product => product.category == category && product.state == state)
//     return product
// }

import { db } from "../data/data.js";
import {
    collection,
    getDocs,
    getDoc,
    addDoc,
    deleteDoc,
    doc,
    where,
    query
} from "firebase/firestore"

const productCollection = collection(db, "products")

export const getAllProducts = async () => {
    const querySnapshot = await getDocs(productCollection)
    const products = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }))

    return products
}

export const getProductById = async (id) => {
    const product = await getDoc(doc(productCollection, id))
    if (product.exists()) {
        return product.data()
    } else {
        return null
    }
}

export const getProductByCategory = async (category, name) => {
    const q = query(productCollection, where("category", "==", category), where("name", "==", name))
    const querySnapshot = await getDocs(q)
    const products = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }))

    return products
}

export const addProduct = async (product) => {
    const response = await addDoc(productCollection, product)
    return { id: response.id, ...product }
}

export const deleteProduct = async (id) => {
    await deleteDoc(doc(productCollection,id))
    return {mensaje: `Producto con id:${id} borrado correctamente`}
}