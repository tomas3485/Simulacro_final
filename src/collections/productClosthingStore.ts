import { getDB } from "../db/mongo"
import { COLLECTION_PRODUCTS } from "../utils";
import { ObjectId } from "mongodb";

export const getRopita = async (page?: number,size?: number)=>{
    const db = getDB();
    page=page || 1;
    size=size || 10;
    return await db.collection(COLLECTION_PRODUCTS).find().skip((page-1)*size).limit(size).toArray();
}

export const getRopitaPorId = async(id:string)=>{
    const db = getDB();
    return await db.collection(COLLECTION_PRODUCTS).findOne({_id:new ObjectId(id)})
}

export const createRopita = async (name: string, size: string, color:string,price: number)=>{
    const db = getDB();
    const result = await db.collection(COLLECTION_PRODUCTS).insertOne({
        name,size,color,price
    });
    const newClothing = await getRopitaPorId(result.insertedId.toString())
    return newClothing;
}

export const getRopasFromIds = async (ids: Array<string>)=>{
    const db = getDB();
    const idsParaMongo= ids.map(x=>new ObjectId(x));

    return db.collection(COLLECTION_PRODUCTS).find({
        _id:{$in: idsParaMongo}
    }).toArray();
} 