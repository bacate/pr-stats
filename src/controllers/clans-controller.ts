import express, { Request, Response } from "express"
import { getAllClansService } from "../services/clans-service"

export const getAllClansController = async (req: Request, res: Response) => {
    const httpResponse = await getAllClansService()

    res.status(httpResponse.statusCode).json(httpResponse.body)
}