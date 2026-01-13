import { ServerModel } from "../models/server-model"

const database: ServerModel[] = [
    {
        id: 1,
        name: "=HOG= Mixed Maps"
    },
    {
        id: 2,
        name: "[LATAMSQUAD] #1 Mapas Mixtos"
    },
    {
        id: 3,
        name: "[NEW] EuroZone"
    },
    {
        id: 4,
        name: "[LATINO] REALITYBRASIL.org"
    },
    {
        id: 5,
        name: "[ENG] Alliance EU"
    },
    {
        id: 6,
        name: "test2#[RU] TikTok War"
    },
    {
        id: 7,
        name: "[SSG] Hardcore"
    },
    {
        id: 8,
        name: "Russian Frontier"
    },
    {
        id: 9,
        name: "[LATAM] Insurgency & AAS 24/7 [PRO-RP] #1"
    },
    {
        id: 10,
        name: "[CN] CY Server"
    },
    {
        id: 11,
        name: "[KR] Hell Joseon Server"
    }
]

export const getAllServersRepository = async (): Promise<ServerModel[]> => {
    return database
}