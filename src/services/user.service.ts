import { prisma } from "../../lib/prisma";
interface IData{
    name:string
    email:string
}
export class UserService{
    static async createUser(data:IData){
        return prisma.user.create({
            data
        })
    }
    static async getUser(){
        return prisma.user.findMany();
    }
    static async updateUser(id:number,data:IData){
        return prisma.user.update({
            where:{id},
            data
        })
    }
    static async deleteUser(id:number){
        return prisma.user.delete({
            where:{id}
        })
    }
}