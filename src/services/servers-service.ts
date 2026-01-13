import { getAllServersRepository } from "../repositories/servers-repository"
import { noContent, ok } from "../utils/http-response"

export const getAllServersService = async () => {
    let response = null

    const data = await getAllServersRepository()

    if (data) {
        response = await ok(data)
    } else {
        response = await noContent()
    }

    return response
}