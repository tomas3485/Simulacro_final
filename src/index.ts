import { ApolloServer } from "apollo-server";
import { connectToMongoDB } from "./db/mongo"
import { typeDefs } from "./graphql/schema";
import { resolvers } from "./graphql/resolver";
import { getUserFromToken } from "./auth";




const start = async ()=>{
    await connectToMongoDB();
    const server = new ApolloServer({
        typeDefs,
        resolvers,
        context: async ({req})=>{
            const token = req.headers.authorization || "";
            const user = token? await getUserFromToken(token) : null;
            return {user}
        }
    })
    await server.listen({port: 4069});
    console.log("Conectado a graphQl tambien")
}

start().catch(err=>console.error(err));