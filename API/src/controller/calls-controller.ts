import { AppError } from "@/utils/AppError";
import { Request, Response} from "express";
import { prisma } from "@/database/prisma";
import {z} from "zod"

export class CallsController{
    async create(req:Request, res: Response){
         const bodySchema = z.object({
            title: z.string().min(3, { message: "Put a valid title" }),
            describe: z.string(),
            service_amount: z.number().positive(),
            status: z.enum(["open", "processing", "ended"]).optional(),
            service_name: z.string().min(6, { message: "Put a valid service name" }),
            client_id: z.number(),
            technical_id:z.number().optional()
        });

        const { title, service_name, describe, service_amount, client_id,  technical_id,status } = bodySchema.parse(req.body);

        if(status === "ended"){
            throw new AppError("This call has ended", 401)
        }

        const calls = await prisma.call.create({
            data: {
                title,
                describe,
                serviceAmount: service_amount,
                status,
                serviceName: service_name,
                clientId: client_id,
                technicalId: technical_id
            },
        });

        return res.json(calls)
    }

    async index(req: Request, res: Response){
        const calls = await prisma.call.findMany({
            select: {
                id: true ,title:true, describe:true, status:true, serviceName: true,serviceAmount:true, updatedAt:true,
                client: {select:{name: true}},
                technical: {select:{name: true}}
            },
        });

        return res.json(calls)
    }

    async find(req: Request, res: Response){
        const paramsSchema = z.object({
                id: z.coerce.number()
            })

        const {id} = paramsSchema.parse(req.params)

        const calls = await prisma.call.findMany({
            where: {clientId: id},
            select: {
                id:true ,title:true, describe:true, status:true, serviceName: true, serviceAmount:true, updatedAt: true,
                client: {select: {name: true}},
                technical: {select: {name: true}},
            },
     })
        
     return res.json(calls)
    }

    async show(req: Request, res: Response){
        const paramsSchema = z.object({
            id: z.coerce.number(),
        });
        const { id } = paramsSchema.parse(req.params);

        const call = await prisma.call.findUnique({
            where: {id},
            select: {
                id: true, title:true, describe:true, status:true, serviceName:true, serviceAmount:true, updatedAt: true,
                client: {select:{name: true}}, 
                technical: {select:{name: true}}
            },
        });

        return res.json(call)
    }

    async update(req: Request, res: Response){
        const paramsSchema = z.object({
            id: z.coerce.number()
        })

        const bodySchema = z.object({
            status: z.enum(["open", "processing", "ended"]).optional(),
            technical_id: z.number().optional()
        })

        const {id} = paramsSchema.parse(req.params)
        const { status, technical_id } = bodySchema.parse(req.body)

        if(!status){
            throw new AppError("Plese change something to update", 400)
        }

        const call = await prisma.call.updateMany({
            data:{
                status,
                technicalId: technical_id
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