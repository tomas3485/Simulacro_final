import { IResolvers } from "@graphql-tools/utils";
import { buyRopita, createUser, validateUser } from "../collections/userClothingStore";
import { signToken } from "../auth";
//import { ClothingUser } from "../types";
import { getDB } from "../db/mongo";
import { ObjectId } from "mongodb";
import { URLSearchParams } from "node:url";
import { createRopita, getRopita, getRopitaPorId } from "../collections/productClosthingStore";


export const resolvers:IResolvers = {

    Query:{
        clothes: async(_,{page,size})=>{
            return await getRopita(page, size);
        },
        clothing: async (_, { id }) => {
            return await getRopitaPorId(id);
        },
        me:async(_,__,{user}) => {
            if(!user)throw new Error("Logeate");
            return {
                _id:user._id.toString(),
                ...user

            }
        }
    },

    User:{
        
    },
    Mutation: {
        register: async (_,{email,password})=>{
            const idDelClienteCreado = await createUser(email,password);
            return signToken(idDelClienteCreado);
        },
        login: async (_,{email,password})=>{
            const user = await validateUser(email,password);
            if(!user) throw new Error("Malas credenciales");
            return signToken(user._id.toString());
        },
        addClothing: async (_, { name, size, color, price },{user}) => {
            if(!user) throw new Error("Tienes que estar logado")
                const result = await createRopita(name,size,color,price);
            return result;
        },
        buyClothing: async (_,{clothingId},{user})=>{
            if(!user) throw new Error("Tienes que estar logado");
            return await buyRopita(clothingId, user.userID);
        }
    }
}