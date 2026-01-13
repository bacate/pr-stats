import { PlayerModel } from "../models/player-model"
import { StatModel } from "../models/stat-model"

const database: PlayerModel[] = [
    {
        id: 1,
        nick: "_Oliver",
        clan: "[DARE]",
        score: 430.5,
        kills: 2596,
        deaths: 1643,
        stats: {
            gameKnowledge: 7.5,
            kitsKnowledge: 7.5,
            aim: 8.5,
            agility: 8.5,
            situationalAwareness: 7.5,
            emotionalIntelligence: 8,
        },
        kits: {
            kit1: "medic",
            kit2: "breacher",
            kit3: "at"
        }
    },
    {
        id: 2,
        nick: "ShadowX",
        clan: "[VOLT]",
        score: 512.3,
        kills: 3120,
        deaths: 1789,
        stats: {
            gameKnowledge: 8,
            kitsKnowledge: 7,
            aim: 9,
            agility: 8,
            situationalAwareness: 8.5,
            emotionalIntelligence: 7.5,
        },
        kits: {
            kit1: "sniper",
            kit2: "recon",
            kit3: "marksman"
        }
    },
    {
        id: 3,
        nick: "RaptorBR",
        clan: "[FURY]",
        score: 389.9,
        kills: 2410,
        deaths: 1902,
        stats: {
            gameKnowledge: 7,
            kitsKnowledge: 6.5,
            aim: 8,
            agility: 7.5,
            situationalAwareness: 7,
            emotionalIntelligence: 6.5,
        },
        kits: {
            kit1: "assault",
            kit2: "support",
            kit3: "engineer"
        }
    },
    {
        id: 4,
        nick: "NeonFox",
        clan: "[NOVA]",
        score: 468.7,
        kills: 2875,
        deaths: 1520,
        stats: {
            gameKnowledge: 8.5,
            kitsKnowledge: 8,
            aim: 8.5,
            agility: 9,
            situationalAwareness: 8,
            emotionalIntelligence: 8.5,
        },
        kits: {
            kit1: "medic",
            kit2: "support",
            kit3: "recon"
        }
    },
    {
        id: 5,
        nick: "IronClad",
        clan: "[TITAN]",
        score: 545.1,
        kills: 3340,
        deaths: 2105,
        stats: {
            gameKnowledge: 9,
            kitsKnowledge: 8.5,
            aim: 7.5,
            agility: 6.5,
            situationalAwareness: 8.5,
            emotionalIntelligence: 9,
        },
        kits: {
            kit1: "engineer",
            kit2: "support",
            kit3: "at"
        }
    }
]

export const getAllPlayersRepository = async (): Promise<PlayerModel[]> => {
    return database
}

export const getPlayerByIdRepository = async (id: number): Promise<PlayerModel | undefined> => {
    return database.find(player => player.id === id)
}

export const createPlayerRepository = async (player: PlayerModel) => {
    return database.push(player)
}

export const deletePlayerRepository = async (id: number) => {
    const index = database.findIndex(player => player.id === id)

    if (index !== -1) {
        database.splice(index, 1)
        return true
    }

    return false

}

export const updatePlayerRepository = async (id: number, stats: StatModel) => {
    const index = database.findIndex(player => player.id === id)

    if (index !== -1) {
        database[index].stats = stats
    }

    return database[index].stats
}