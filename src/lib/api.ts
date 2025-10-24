import { RaceData, HorseMetrics, HumanInfluence, RaceContext, MarketSignals } from './types';

export interface RaceAPIResponse {
  racecourse: string;
  races: {
    id: string;
    name: string;
    time: string;
    distance: string;
    going?: string;
    class?: string;
    horses: {
      name: string;
      number: number;
      jockey: string;
      trainer: string;
      weight: number;
      form: string;
      odds: number;
      draw?: number;
      age?: number;
      daysRest?: number;
      jockeyWinRate?: number;
      trainerForm?: number;
      speedRating?: number;
    }[];
  }[];
}

export async function fetchTodaysRaces(): Promise<RaceData[]> {
  const mockData: RaceAPIResponse[] = [
    {
      racecourse: "Ascot",
      races: [
        {
          id: "ascot-1430",
          name: "2:30 Maiden Stakes",
          time: "14:30",
          distance: "1m",
          going: "Good to Firm",
          class: "Class 4",
          horses: [
            {
              name: "Thunder Strike",
              number: 1,
              jockey: "Ryan Moore",
              trainer: "Aidan O'Brien",
              weight: 126,
              form: "32241",
              odds: 3.5,
              draw: 5,
              age: 3,
              daysRest: 21,
              jockeyWinRate: 28.5,
              trainerForm: 32.0,
              speedRating: 95
            },
            {
              name: "Golden Dream",
              number: 2,
              jockey: "William Buick",
              trainer: "Charlie Appleby",
              weight: 126,
              form: "11352",
              odds: 2.8,
              draw: 3,
              age: 3,
              daysRest: 14,
              jockeyWinRate: 25.3,
              trainerForm: 38.5,
              speedRating: 98
            },
            {
              name: "Royal Prospect",
              number: 3,
              jockey: "Frankie Dettori",
              trainer: "John Gosden",
              weight: 129,
              form: "2113",
              odds: 4.2,
              draw: 8,
              age: 4,
              daysRest: 28,
              jockeyWinRate: 31.2,
              trainerForm: 29.8,
              speedRating: 93
            },
            {
              name: "Desert Wind",
              number: 4,
              jockey: "Oisin Murphy",
              trainer: "Andrew Balding",
              weight: 124,
              form: "43126",
              odds: 6.5,
              draw: 2,
              age: 3,
              daysRest: 35,
              jockeyWinRate: 22.7,
              trainerForm: 24.5,
              speedRating: 89
            },
            {
              name: "Silver Arrow",
              number: 5,
              jockey: "Jim Crowley",
              trainer: "Roger Varian",
              weight: 126,
              form: "21543",
              odds: 7.0,
              draw: 6,
              age: 3,
              daysRest: 42,
              jockeyWinRate: 19.8,
              trainerForm: 21.3,
              speedRating: 87
            }
          ]
        },
        {
          id: "ascot-1505",
          name: "3:05 Handicap",
          time: "15:05",
          distance: "1m 2f",
          going: "Good to Firm",
          class: "Class 3",
          horses: [
            {
              name: "Midnight Runner",
              number: 1,
              jockey: "Ryan Moore",
              trainer: "Aidan O'Brien",
              weight: 133,
              form: "11214",
              odds: 4.0,
              draw: 4,
              age: 4,
              daysRest: 21,
              jockeyWinRate: 28.5,
              trainerForm: 32.0,
              speedRating: 102
            },
            {
              name: "Celtic Star",
              number: 2,
              jockey: "William Buick",
              trainer: "Charlie Appleby",
              weight: 131,
              form: "32112",
              odds: 3.2,
              draw: 7,
              age: 5,
              daysRest: 14,
              jockeyWinRate: 25.3,
              trainerForm: 38.5,
              speedRating: 105
            },
            {
              name: "Atlantic Breeze",
              number: 3,
              jockey: "Tom Marquand",
              trainer: "William Haggas",
              weight: 128,
              form: "21345",
              odds: 5.5,
              draw: 2,
              age: 4,
              daysRest: 28,
              jockeyWinRate: 21.4,
              trainerForm: 27.6,
              speedRating: 98
            }
          ]
        }
      ]
    },
    {
      racecourse: "Newmarket",
      races: [
        {
          id: "newmarket-1445",
          name: "2:45 Fillies Stakes",
          time: "14:45",
          distance: "7f",
          going: "Good",
          class: "Class 2",
          horses: [
            {
              name: "Lady Superior",
              number: 1,
              jockey: "Frankie Dettori",
              trainer: "John Gosden",
              weight: 126,
              form: "1121",
              odds: 2.5,
              draw: 3,
              age: 3,
              daysRest: 21,
              jockeyWinRate: 31.2,
              trainerForm: 29.8,
              speedRating: 108
            },
            {
              name: "Queen's Gambit",
              number: 2,
              jockey: "Ryan Moore",
              trainer: "Aidan O'Brien",
              weight: 126,
              form: "2111",
              odds: 3.0,
              draw: 5,
              age: 3,
              daysRest: 14,
              jockeyWinRate: 28.5,
              trainerForm: 32.0,
              speedRating: 106
            },
            {
              name: "Diamond Princess",
              number: 3,
              jockey: "William Buick",
              trainer: "Charlie Appleby",
              weight: 126,
              form: "31211",
              odds: 4.5,
              draw: 1,
              age: 3,
              daysRest: 28,
              jockeyWinRate: 25.3,
              trainerForm: 38.5,
              speedRating: 103
            },
            {
              name: "Sapphire Sky",
              number: 4,
              jockey: "Oisin Murphy",
              trainer: "Andrew Balding",
              weight: 126,
              form: "41232",
              odds: 6.0,
              draw: 4,
              age: 3,
              daysRest: 35,
              jockeyWinRate: 22.7,
              trainerForm: 24.5,
              speedRating: 99
            }
          ]
        },
        {
          id: "newmarket-1520",
          name: "3:20 Group 3",
          time: "15:20",
          distance: "1m 4f",
          going: "Good",
          class: "Group 3",
          horses: [
            {
              name: "Master Plan",
              number: 1,
              jockey: "Ryan Moore",
              trainer: "Aidan O'Brien",
              weight: 133,
              form: "1131",
              odds: 2.8,
              draw: 6,
              age: 4,
              daysRest: 21,
              jockeyWinRate: 28.5,
              trainerForm: 32.0,
              speedRating: 112
            },
            {
              name: "Warrior King",
              number: 2,
              jockey: "Frankie Dettori",
              trainer: "John Gosden",
              weight: 133,
              form: "2112",
              odds: 3.5,
              draw: 3,
              age: 5,
              daysRest: 28,
              jockeyWinRate: 31.2,
              trainerForm: 29.8,
              speedRating: 110
            },
            {
              name: "Emperor's Choice",
              number: 3,
              jockey: "William Buick",
              trainer: "Charlie Appleby",
              weight: 133,
              form: "11124",
              odds: 4.0,
              draw: 4,
              age: 4,
              daysRest: 14,
              jockeyWinRate: 25.3,
              trainerForm: 38.5,
              speedRating: 109
            }
          ]
        }
      ]
    },
    {
      racecourse: "York",
      races: [
        {
          id: "york-1500",
          name: "3:00 Sprint Cup",
          time: "15:00",
          distance: "6f",
          going: "Soft",
          class: "Class 2",
          horses: [
            {
              name: "Speed Demon",
              number: 1,
              jockey: "Jim Crowley",
              trainer: "Roger Varian",
              weight: 128,
              form: "1112",
              odds: 3.0,
              draw: 2,
              age: 4,
              daysRest: 21,
              jockeyWinRate: 19.8,
              trainerForm: 21.3,
              speedRating: 110
            },
            {
              name: "Lightning Bolt",
              number: 2,
              jockey: "Oisin Murphy",
              trainer: "Andrew Balding",
              weight: 130,
              form: "21131",
              odds: 3.8,
              draw: 5,
              age: 5,
              daysRest: 28,
              jockeyWinRate: 22.7,
              trainerForm: 24.5,
              speedRating: 108
            },
            {
              name: "Rocket Man",
              number: 3,
              jockey: "Tom Marquand",
              trainer: "William Haggas",
              weight: 126,
              form: "31211",
              odds: 4.5,
              draw: 1,
              age: 3,
              daysRest: 14,
              jockeyWinRate: 21.4,
              trainerForm: 27.6,
              speedRating: 106
            }
          ]
        }
      ]
    }
  ];

  return convertAPIDataToRaceData(mockData);
}

function convertAPIDataToRaceData(apiData: RaceAPIResponse[]): RaceData[] {
  const allRaces: RaceData[] = [];

  apiData.forEach(racecourse => {
    racecourse.races.forEach(race => {
      const raceData: RaceData = {
        id: race.id,
        raceName: race.name,
        trackName: racecourse.racecourse,
        distance: race.distance,
        raceTime: race.time,
        horses: race.horses.map(horse => ({
          metrics: {
            horseName: horse.name,
            recentForm: horse.form,
            speedFigure: horse.speedRating || 90,
            weightCarried: horse.weight,
            courseDistanceRecord: "Unknown",
            daysSinceLastRun: horse.daysRest || 21
          },
          human: {
            jockeyName: horse.jockey,
            jockeyWinRate: horse.jockeyWinRate || 20,
            trainerName: horse.trainer,
            trainerForm: horse.trainerForm || 25
          },
          context: {
            drawPosition: horse.draw || horse.number,
            goingPreference: "Good",
            currentGoing: race.going || "Good",
            classShift: race.class || "Unknown"
          },
          market: {
            currentOdds: horse.odds,
            openingOdds: horse.odds * 1.1,
            oddsMovement: horse.odds < (horse.odds * 1.1) ? "shortening" : "drifting"
          }
        }))
      };
      allRaces.push(raceData);
    });
  });

  return allRaces;
}
