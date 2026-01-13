export interface PlayerModel {
    id: number,
    nick: string,
    clan: string,
    score: number,
    kills: number,
    deaths: number,
    stats: {
        gameKnowledge: number,
        kitsKnowledge: number,
        aim: number,
        agility: number,
        situationalAwareness: number,
        emotionalIntelligence: number,
    },
    kits: { kit1: string, kit2: string, kit3: string }
}