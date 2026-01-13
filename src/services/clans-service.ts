import { getAllClansRepository } from "../repositories/clans-repository"
import { noContent, ok } from "../utils/http-response"

export const getAllClansService = async () => {
    let response = null
    const data = await getAllClansRepository()

    if (data) {
        response = await ok(data)
    } else {
        response = await noContent()
    }

    return response
}