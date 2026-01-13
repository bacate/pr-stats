import { HttpResponseModel } from "../models/http-response-model"

export const ok = async (data: any): Promise<HttpResponseModel> => {
    return {
        statusCode: 200,
        body: data
    }
}

export const badRequest = async (): Promise<HttpResponseModel> => {
    return {
        statusCode: 400,
        body: { message: "bad request" }
    }
}

export const created = async (): Promise<HttpResponseModel> => {
    return {
        statusCode: 201,
        body: { message: "created" }
    }
}

export const deleted = async (): Promise<HttpResponseModel> => {
    return {
        statusCode: 200,
        body: { message: "deleted" }
    }
}

export const noContent = async (): Promise<HttpResponseModel> => {
    return {
        statusCode: 204,
        body: { message: "no content" }
    }
}