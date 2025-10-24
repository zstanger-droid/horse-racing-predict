import { RaceData } from './types';

export async function fetchTodaysRaces(): Promise<RaceData[]> {
  return generateMockRaceData();
}

function generateMockRaceData(): RaceData[] {
  const racecourses = [
    { name: 'Ascot', distances: ['1m', '1m2f', '1m4f', '2m'] },
    { name: 'Cheltenham', distances: ['2m', '2m4f', '3m', '3m2f'] },
    { name: 'Newmarket', distances: ['6f', '7f', '1m', '1m2f'] },
    { name: 'York', distances: ['5f', '6f', '1m', '1m4f'] },
    { name: 'Epsom', distances: ['1m', '1m2f', '1m4f'] },
  ];

  const horseNames = [
    'Desert Crown', 'Inspiral', 'Bay Bridge', 'Emily Upjohn', 'Luxembourg',
    'Native Trail', 'Coroebus', 'Baaeed', 'Westover', 'Hukum',
    'Sea La Rosa', 'Frankie Dettori', 'Tuesday', 'Noble Truth', 'Alenquer',
    'Lord North', 'Mishriff', 'Adayar', 'Hurricane Lane', 'Snowfall',
    'Palace Pier', 'Alcohol Free', 'Poetic Flare', 'St Mark\'s Basilica', 'Mother Earth',
    'Love', 'Ghaiyyath', 'Enable', 'Crystal Ocean', 'Too Darn Hot',
  ];

  const jockeyNames = [
    'William Buick', 'Frankie Dettori', 'Ryan Moore', 'Oisin Murphy', 'James Doyle',
    'Tom Marquand', 'Hollie Doyle', 'Jim Crowley', 'Andrea Atzeni', 'Daniel Tudhope',
    'Silvestre De Sousa', 'David Probert', 'Robert Havlin', 'Richard Kingscote', 'Adam Kirby',
  ];

  const trainerNames = [
    'John Gosden', 'Aidan O\'Brien', 'Charlie Appleby', 'Sir Michael Stoute', 'William Haggas',
    'Andrew Balding', 'Mark Johnston', 'Roger Varian', 'Ralph Beckett', 'John & Thady Gosden',
    'Ed Walker', 'Hugo Palmer', 'Richard Hannon', 'Archie Watson', 'Tom Clover',
  ];

  const forms = ['1-2-1', '2-1-3', '1-1-2', '3-2-1', '1-3-2', '2-2-1', '1-4-2', '4-1-1', '2-3-1', '1-1-1'];
  const goings = ['Good', 'Good to Firm', 'Firm', 'Good to Soft', 'Soft'];
  const classes = ['Class 1', 'Class 2', 'Class 3', 'Listed', 'Group 3', 'Group 2', 'Group 1'];

  const races: RaceData[] = [];
  const now = new Date();

  for (let i = 0; i < 8; i++) {
    const racecourse = racecourses[Math.floor(Math.random() * racecourses.length)];
    const distance = racecourse.distances[Math.floor(Math.random() * racecourse.distances.length)];
    const numHorses = 6 + Math.floor(Math.random() * 8);
    const raceHour = 13 + Math.floor(i / 2);
    const raceMinute = (i % 2) * 30;
    const raceTime = new Date(now);
    raceTime.setHours(raceHour, raceMinute, 0);

    const shuffledHorses = [...horseNames].sort(() => Math.random() - 0.5).slice(0, numHorses);
    const shuffledJockeys = [...jockeyNames].sort(() => Math.random() - 0.5);
    const shuffledTrainers = [...trainerNames].sort(() => Math.random() - 0.5);

    const horses = shuffledHorses.map((horseName, idx) => {
      const speedFigure = 75 + Math.floor(Math.random() * 35);
      const jockeyWinRate = 10 + Math.floor(Math.random() * 25);
      const trainerForm = 15 + Math.floor(Math.random() * 30);
      const daysSinceLastRun = 7 + Math.floor(Math.random() * 35);
      const currentOdds = 2 + Math.random() * 18;
      const oddsMovement = Math.random() > 0.5 ? 'shortening' : Math.random() > 0.3 ? 'stable' : 'drifting';

      return {
        metrics: {
          horseName,
          recentForm: forms[Math.floor(Math.random() * forms.length)],
          speedFigure,
          weightCarried: 120 + Math.floor(Math.random() * 15),
          courseDistanceRecord: Math.random() > 0.3 ? `${Math.floor(Math.random() * 3)}-${Math.floor(Math.random() * 3)}-${Math.floor(Math.random() * 3)}` : 'No record',
          daysSinceLastRun,
        },
        human: {
          jockeyName: shuffledJockeys[idx % shuffledJockeys.length],
          jockeyWinRate,
          trainerName: shuffledTrainers[idx % shuffledTrainers.length],
          trainerForm,
          comboHistory: Math.random() > 0.5 ? `${Math.floor(Math.random() * 10)}/${Math.floor(Math.random() * 30) + 10}` : 'N/A',
        },
        context: {
          drawPosition: idx + 1,
          goingPreference: goings[Math.floor(Math.random() * goings.length)],
          currentGoing: goings[Math.floor(Math.random() * goings.length)],
          classShift: classes[Math.floor(Math.random() * classes.length)],
        },
        market: {
          currentOdds,
          openingOdds: currentOdds * (0.9 + Math.random() * 0.3),
          oddsMovement,
          paceProfile: Math.random() > 0.5 ? 'Front runner' : Math.random() > 0.5 ? 'Closer' : 'Mid-pack',
          headgearChanges: Math.random() > 0.7 ? 'First time visor' : Math.random() > 0.9 ? 'Tongue tie added' : 'None',
        },
        advanced: {
          normalizedSpeed: 95 + Math.random() * 10,
          accelerationProfile: Math.random() > 0.5 ? 'Improving' : Math.random() > 0.5 ? 'Stable' : 'Declining',
          trainerROI: -10 + Math.random() * 40,
          historicalWinRate: 10 + Math.random() * 25,
        },
      };
    });

    races.push({
      id: `race-${Date.now()}-${i}`,
      raceName: `${distance} ${classes[Math.floor(Math.random() * classes.length)]} Handicap`,
      trackName: racecourse.name,
      distance,
      raceTime: raceTime.toISOString(),
      horses,
    });
  }

  return races;
}
