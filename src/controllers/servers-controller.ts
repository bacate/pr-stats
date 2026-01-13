import { Response, Request } from "express"
import { getAllServersService } from "../services/servers-service"

export const getAllServersController = async (req: Request, res: Response) => {
    const httpResponse = await getAllServersService()

    res.status(httpResponse.statusCode).json(httpResponse.body)
}