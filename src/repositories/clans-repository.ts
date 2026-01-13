import { ClanModel } from "../models/clan-model";

const database: ClanModel[] = [
    {
        id: 1,
        name: "[DARE]"
    },
    {
        id: 2,
        name: "[=VG=]"
    },
    {
        id: 3,
        name: "[R-CON]"
    },
    {
        id: 4,
        name: "[PRTA]"
    },
    {
        id: 5,
        name: "[RUS]"
    },
    {
        id: 6,
        name: "[UKF]"
    },
    {
        id: 7,
        name: "[1stRB]"
    },
    {
        id: 8,
        name: "[3rdID]"
    },
    {
        id: 9,
        name: "[SASR]"
    },
    {
        id: 10,
        name: "[FOLG]"
    }
]


export const getAllClansRepository = async (): Promise<ClanModel[]> => {
    return database
}