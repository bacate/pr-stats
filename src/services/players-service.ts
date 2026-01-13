import { createPlayerRepository, deletePlayerRepository, getAllPlayersRepository, getPlayerByIdRepository, updatePlayerRepository } from "../repositories/players-repository"
import { badRequest, created, deleted, noContent, ok } from "../utils/http-response"


export const getAllPlayersService = async () => {
    let response = null
    const data = await getAllPlayersRepository()

    if (data) {
        response = await ok(data)
    } else {
        response = await noContent()
    }

    return response
}

export const getPlayerByIdService = async (id: number) => {
    let response = null
    const data = await getPlayerByIdRepository(id)

    if (data) {
        response = await ok(data)
    } else {
        response = await noContent()
    }

    return response
}

export const createPlayerService = async (player: any) => {
    let response = null

    if (Object.keys(player).length !== 0) {
        await createPlayerRepository(player)
        response = await created()
    } else {
        response = await badRequest()
    }

    return response
}

export const deletePlayerService = async (id: number) => {
    let response = null
    let isDeleted = await deletePlayerRepository(id)

    if (isDeleted) {
        response = await deleted()
    } else {
        response = await noContent()
    }

    return response
}

export const updatePlayerService = async (id: number, stats: any) => {
    let response = null

    const data = await updatePlayerRepository(id, stats)

    if (data) {
        response = await ok(data)
    } else {
        response = await badRequest()
    }

    return response
}