import { playerGameLogs, players, teamGameLogs, teams } from '../data/mockData';

export class SportsDataProvider {
  async getPlayerProfile(playerId: string) {
    return players.find((player) => player.id === playerId) || null;
  }

  async getPlayerGameLogs(playerId: string, _season: string) {
    return playerGameLogs[playerId] || [];
  }

  async getTeamProfile(teamId: string) {
    return teams.find((team) => team.id === teamId) || null;
  }

  async getTeamGameLogs(teamId: string, _season: string) {
    return teamGameLogs[teamId] || [];
  }
}

export const sportsDataProvider = new SportsDataProvider();
