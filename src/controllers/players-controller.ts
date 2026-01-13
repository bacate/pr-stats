import express, { Request, Response } from "express"
import { createPlayerService, deletePlayerService, getAllPlayersService, getPlayerByIdService, updatePlayerService } from "../services/players-service"

export const getAllPlayersController = async (req: Request, res: Response) => {

    const httpResponse = await getAllPlayersService()

    res.status(httpResponse.statusCode).json(httpResponse.body)
}

export const getPlayerByIdController = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string)

    const httpResponse = await getPlayerByIdService(id)

    res.status(httpResponse.statusCode).json(httpResponse.body)
}

export const createPlayerController = async (req: Request, res: Response) => {
    const body = req.body

    const httpResponse = await createPlayerService(body)

    res.status(httpResponse.statusCode).json(httpResponse.body)
}

export const deletePlayerController = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string)

    const httpResponse = await deletePlayerService(id)

    res.status(httpResponse.statusCode).json(httpResponse.body)
}

export const updatePlayerController = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string)
    const body = req.body

    const httpResponse = await updatePlayerService(id, body)

    res.status(httpResponse.statusCode).json(httpResponse.body)

}