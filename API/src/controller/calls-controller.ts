import { AppError } from "@/utils/AppError";
import { Request, Response} from "express";
import { prisma } from "@/database/prisma";
import { hash } from "bcrypt";
import {z} from "zod"

export class CallsController{
    async create(req:Request, res: Response){
         const bodySchema = z.object({
            title: z.string().min(3, { message: "Put a valid title" }),
            describe: z.string().min(10),
            amount: z.number().positive(),
            status: z.enum(["aberto", "em_andamento", "encerrado"]),
            serviceName: z.string().min(6, { message: "Put a valid service name" }),
            clientId: z.number(),
            technicalId: z.number(),
        });

        const { title, serviceName, describe, amount, clientId, technicalId, status } = bodySchema.parse(req.body);

        if(status === "encerrado"){
            throw new AppError("This call has ended", 401)
        }

        const calls = await prisma.call.create({
            data: {
                title,
                describe,
                amount,
                status,
                serviceName: serviceName,
                clientId: clientId,
                technicalId: technicalId,
            },
        });

        return res.json(calls)
    }

    async index(req: Request, res: Response){
        const calls = await prisma.call.findMany({
            select: {
                title:true, describe:true, status:true, amount:true,
                user: {select:{name: true}},
                technical: {select:{name: true}},
            },
        });

        return res.json(calls)
    }

    async showC(req: Request, res: Response){
        const paramsSchema = z.object({
            id: z.coerce.number(),
        });
        const { id } = paramsSchema.parse(req.params);

        const call = await prisma.call.findUnique({
            where: {id},
            select: {
                title:true, describe:true, status:true, amount:true,
                user: {select:{name: true}},
                technical: {select:{name: true}},
            },
        });

        return res.json(call)
    }

    async showT(req: Request, res: Response){
        const paramsSchema = z.object({
            id: z.coerce.number(),
        });
        const { id } = paramsSchema.parse(req.params);

        const call = await prisma.call.findUnique({
            where: {id},
            select: {
                title:true, describe:true, status:true, amount:true,
                user: {select:{name: true}},
                technical: {select:{name: true}},
            },
        });

        return res.json(call)
    }

    async update(req: Request, res: Response){
        const paramsSchema = z.object({
            id: z.coerce.number()
        })

        const bodySchema = z.object({
            status: z.enum(["aberto", "em_andamento", "encerrado"])
        })

        const {id} = paramsSchema.parse(req.params)
        const { status } = bodySchema.parse(req.body)

        if(!status){
            throw new AppError("Plese change something to update", 400)
        }

        const call = await prisma.call.update({
            data:{
                status
            },
            where:{
                id
            }
        })

        return res.json({message: "update realised", call})
    }

    async remove(req: Request, res: Response){
        const paramsSchema = z.object({
            id: z.coerce.number()
        })

        const { id } = paramsSchema.parse(req.params);

        const call = await prisma.call.delete({where: { id } })

        return res.status(202).json({message: "User deleted sucessfully", call})
    }
}