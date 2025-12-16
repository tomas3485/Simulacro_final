import { getDB } from "../db/mongo";
import bcrypt from "bcryptjs";
import { COLLECTION_USERS } from "../utils";
import { ObjectId } from "mongodb";
import { getRopitaPorId } from "./productClosthingStore";

export const createUser = async (email: string, password: string) => {
    const db = getDB();
    const toEncriptao = await bcrypt.hash(password, 10);

    const result = await db.collection(COLLECTION_USERS).insertOne({
        email,
        password: toEncriptao,
        clothes: []
    });

    return result.insertedId.toString();
};

export const validateUser = async (email: string, password:string)=>{
    const db=getDB();
    const user = await db.collection(COLLECTION_USERS).findOne({email});
    if(!user) return null;
    const passComparada = await bcrypt.compare(password,user.password);
    if(!passComparada)throw new Error("Constraseña mal");
    return user;
}

export const buyRopita = async (idDeRopa: string,userId: string) => {
    const db = getDB();
    const RopitaAnadir = await getRopitaPorId(idDeRopa);
    if(!RopitaAnadir)return new Error("Tal ropa no existe");
    await db.collection(COLLECTION_USERS).updateOne({_id: new ObjectId(userId)},{
        $addToSet: {clothes: idDeRopa}
    });

    const updateUser = await db.collection(COLLECTION_USERS).findOne({_id: new ObjectId(userId)})
    return updateUser;
}