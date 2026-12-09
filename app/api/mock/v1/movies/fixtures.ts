import type { Movie, MovieDetail, MovieVideo } from "~/types/movie";

export const MOCK_MOVIES_LIST: Movie[] = [
  {
    id: 268,
    title: "Batman",
    overview:
      "Batman must face his most ruthless nemesis when a deformed madman calling himself 'The Joker' seizes control of Gotham's criminal underworld.",
    posterPath: "/cij4dd21v2Rk2YtUQbV5kW69WB2.jpg",
    backdropPath: "/2va32apQP97gvUxaMnL5wYt4CRB.jpg",
    voteAverage: 7.2,
    releaseDate: "1989-06-21",
  },
  {
    id: 155,
    title: "The Dark Knight",
    overview:
      "Batman raises the stakes in his war on crime with the help of Lt. Jim Gordon and District Attorney Harvey Dent to dismantle organized crime in Gotham.",
    posterPath: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdropPath: "/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg",
    voteAverage: 8.5,
    releaseDate: "2008-07-16",
  },
  {
    id: 272,
    title: "Batman Begins",
    overview:
      "Driven by tragedy, billionaire Bruce Wayne dedicates his life to uncovering and defeating the corruption that plagues his home, Gotham City.",
    posterPath: "/4MpN4kIEqUjW8OPtOQJXlTdHiJV.jpg",
    backdropPath: null,
    voteAverage: 7.7,
    releaseDate: "2005-06-10",
  },
  {
    id: 49026,
    title: "The Dark Knight Rises",
    overview:
      "Following the death of District Attorney Harvey Dent, Batman assumes responsibility for Dent's crimes to protect the late attorney's reputation.",
    posterPath: "/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg",
    backdropPath: null,
    voteAverage: 7.8,
    releaseDate: "2012-07-17",
  },
  {
    id: 414906,
    title: "The Batman",
    overview:
      "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.",
    posterPath: "/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    backdropPath: null,
    voteAverage: 7.7,
    releaseDate: "2022-03-01",
  },
  {
    id: 364,
    title: "Batman Returns",
    overview:
      "While Batman deals with a deformed man calling himself the Penguin wreaking havoc across Gotham, a female employee of a corrupt tycoon becomes Catwoman.",
    posterPath: "/jKBjeXM7iBBV9UkUcOXx3m7FSHY.jpg",
    backdropPath: null,
    voteAverage: 6.9,
    releaseDate: "1992-06-19",
  },
  {
    id: 414,
    title: "Batman Forever",
    overview:
      "Batman must battle former district attorney Harvey Dent, who is now Two-Face, and Edward Nygma, The Riddler, with help from an amorous psychologist.",
    posterPath: "/i0fJS8M5UKoETjjJ0zwUiKaR8tr.jpg",
    backdropPath: null,
    voteAverage: 5.4,
    releaseDate: "1995-06-16",
  },
  {
    id: 415,
    title: "Batman & Robin",
    overview:
      "Batman and Robin deal with relationship issues while preventing Mr. Freeze and Poison Ivy from attacking Gotham City.",
    posterPath: "/i7hEUpDuMN2LOrCEifFyGSHZQSY.jpg",
    backdropPath: null,
    voteAverage: 4.4,
    releaseDate: "1997-06-20",
  },
  {
    id: 324849,
    title: "The Lego Batman Movie",
    overview:
      "A cooler-than-ever Bruce Wayne must deal with the usual suspects as they plan to rule Gotham City while discovering that he has accidentally adopted a teenage orphan.",
    posterPath: "/e1TliRWOdXQ73pRunbpFiGst6Kd.jpg",
    backdropPath: null,
    voteAverage: 7.2,
    releaseDate: "2017-02-08",
  },
  {
    id: 14919,
    title: "Batman: Mask of the Phantasm",
    overview:
      "When a powerful criminal figure returns to Gotham City, Batman must clear his name after a mysterious masked vigilante begins eliminating mob bosses.",
    posterPath: "/hT4ehUteagUrhUOHAtmYiY7mp5l.jpg",
    backdropPath: null,
    voteAverage: 7.5,
    releaseDate: "1993-12-25",
  },
  {
    id: 40662,
    title: "Batman: Under the Red Hood",
    overview:
      "Batman faces his ultimate challenge as the mysterious Red Hood takes Gotham City by firestorm, matching the Dark Knight's every move.",
    posterPath: "/7lmHqHg1rG9b4U8MjuyQjmJ7Qm0.jpg",
    backdropPath: null,
    voteAverage: 7.8,
    releaseDate: "2010-07-27",
  },
  {
    id: 69735,
    title: "Batman: Year One",
    overview:
      "Two men come to Gotham City: Bruce Wayne after years abroad feeding his lifelong obsession for justice and Jim Gordon after being too honest a cop.",
    posterPath: "/mLZRhulJcDsxZWTdfx0trtk6y07.jpg",
    backdropPath: null,
    voteAverage: 7.3,
    releaseDate: "2011-09-27",
  },
  {
    id: 123025,
    title: "Batman: The Dark Knight Returns, Part 1",
    overview:
      "Batman has not been seen for ten years. A new breed of criminal ravages Gotham City, forcing a 55-year-old Bruce Wayne back into the cape and cowl.",
    posterPath: "/rVr2Tdp2LcL3DheXUrVN345Myhg.jpg",
    backdropPath: null,
    voteAverage: 7.8,
    releaseDate: "2012-09-06",
  },
  {
    id: 142061,
    title: "Batman: The Dark Knight Returns, Part 2",
    overview:
      "Batman has stopped the reign of terror that The Mutants had cast upon his city, only to face the return of his greatest nemesis and Superman.",
    posterPath: "/d1TqoVkyL4x0dlu9w3F9Ah4LjNv.jpg",
    backdropPath: null,
    voteAverage: 7.9,
    releaseDate: "2013-01-03",
  },
  {
    id: 242643,
    title: "Batman: Assault on Arkham",
    overview:
      "Batman works desperately to find a bomb planted by the Joker while Amanda Waller sends her newly formed Suicide Squad to break into Arkham Asylum.",
    posterPath: "/b9KxvIAZkl2f57kjObj8Z9z9LhL.jpg",
    backdropPath: null,
    voteAverage: 7.3,
    releaseDate: "2014-08-12",
  },
  {
    id: 382322,
    title: "Batman: The Killing Joke",
    overview:
      "As Batman hunts for the escaped Joker, the Clown Prince of Crime attacks the Gordon family to prove a diabolical point mirroring his own fall into madness.",
    posterPath: "/lrQ3LeNIN0nmviZ692seNBUl1Pq.jpg",
    backdropPath: null,
    voteAverage: 6.6,
    releaseDate: "2016-07-24",
  },
  {
    id: 209112,
    title: "Batman v Superman: Dawn of Justice",
    overview:
      "Fearing the actions of a god-like Super Hero left unchecked, Gotham City's own formidable vigilante takes on Metropolis's most revered modern-day savior.",
    posterPath: "/5UsK3grJvtQrtzEgqNlDljJW96w.jpg",
    backdropPath: null,
    voteAverage: 6.0,
    releaseDate: "2016-03-23",
  },
  {
    id: 251519,
    title: "Son of Batman",
    overview:
      "Batman learns he has a violent, unruly pre-teen son, secretly raised by the terrorist group the League of Assassins.",
    posterPath: "/yHx8OLSKc3VtIBB5lIe90c0fHOX.jpg",
    backdropPath: null,
    voteAverage: 7.0,
    releaseDate: "2014-05-13",
  },
  {
    id: 321528,
    title: "Batman vs. Robin",
    overview:
      "Damian Wayne is having a hard time coping with his father's 'no killing' rule while a shadowy organization called the Court of Owls targets Gotham.",
    posterPath: "/aGp9XDXmVM5lCKHWtgBC15S7XLr.jpg",
    backdropPath: null,
    voteAverage: 7.2,
    releaseDate: "2015-04-14",
  },
  {
    id: 366924,
    title: "Batman: Bad Blood",
    overview:
      "Bruce Wayne is missing. Alfred covers for him while Nightwing and Robin patrol Gotham City in his stead, joined by Batwoman and Batwing.",
    posterPath: "/ktjbGsGm5GKlHDvvwQajXvDW2BN.jpg",
    backdropPath: null,
    voteAverage: 7.2,
    releaseDate: "2016-03-22",
  },
  {
    id: 471474,
    title: "Batman: Gotham by Gaslight",
    overview:
      "In an alternative Victorian Age Gotham City, Batman begins his war on crime while he investigates a new series of murders by Jack the Ripper.",
    posterPath: "/7souLi5zqQCnpZVghaXv0Wowi0y.jpg",
    backdropPath: null,
    voteAverage: 6.7,
    releaseDate: "2018-01-12",
  },
  {
    id: 485942,
    title: "Batman Ninja",
    overview:
      "Batman, along with many of his allies and adversaries, finds himself transplanted from modern Gotham City to feudal Japan.",
    posterPath: "/5xSB0Npkc9Fd9kahKBsq9P4Cdzp.jpg",
    backdropPath: null,
    voteAverage: 5.9,
    releaseDate: "2018-06-15",
  },
  {
    id: 537056,
    title: "Batman: Hush",
    overview:
      "A mysterious new villain known only as Hush uses a gallery of villains to destroy Batman's crime-fighting career as well as Bruce Wayne's personal life.",
    posterPath: "/eiVQORVyVuNNZHPAELuWtlXoQsD.jpg",
    backdropPath: null,
    voteAverage: 7.2,
    releaseDate: "2019-07-19",
  },
  {
    id: 736073,
    title: "Batman: The Long Halloween, Part One",
    overview:
      "At brutal killings on holidays, the world's greatest detective teams up with James Gordon and Harvey Dent to hunt a killer known as Holiday.",
    posterPath: "/sR7gppb0YGjwLvE6Vnj6wYv5MnW.jpg",
    backdropPath: null,
    voteAverage: 7.5,
    releaseDate: "2021-06-21",
  },
  {
    id: 736074,
    title: "Batman: The Long Halloween, Part Two",
    overview:
      "As the Holiday Killer continues to stalk Gotham's underworld, Batman uncovers a conspiracy that threatens to tear the city apart.",
    posterPath: "/5X1n5q08mZ7NpNpxehMFODxfNYq.jpg",
    backdropPath: null,
    voteAverage: 7.4,
    releaseDate: "2021-07-26",
  },
  {
    id: 693134,
    title: "Dune: Part Two",
    overview:
      "Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a path of revenge against the conspirators who destroyed his family.",
    posterPath: "/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    backdropPath: "/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    voteAverage: 8.2,
    releaseDate: "2024-02-27",
  },
  {
    id: 27205,
    title: "Inception",
    overview:
      "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets, is offered a chance to regain his old life.",
    posterPath: "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    backdropPath: "/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
    voteAverage: 8.4,
    releaseDate: "2010-07-15",
  },
  {
    id: 157336,
    title: "Interstellar",
    overview:
      "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel.",
    posterPath: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdropPath: "/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    voteAverage: 8.4,
    releaseDate: "2014-11-05",
  },
  {
    id: 496243,
    title: "Parasite",
    overview:
      "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until an unexpected incident occurs.",
    posterPath: "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    backdropPath: "/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
    voteAverage: 8.5,
    releaseDate: "2019-05-30",
  },
  {
    id: 100402,
    title: "Batman: Soul of the Dragon",
    overview: null,
    posterPath: null,
    backdropPath: null,
    voteAverage: 6.7,
    releaseDate: null,
  },
];

interface MovieDetailExtras {
  runtime: number | null;
  tagline: string | null;
  genres: string[];
}

const MOCK_MOVIE_EXTRAS: Record<number, MovieDetailExtras> = {
  268: {
    runtime: 126,
    tagline: "Have you ever danced with the devil in the pale moonlight?",
    genres: ["Fantasy", "Action", "Crime"],
  },
  155: {
    runtime: 152,
    tagline: "Welcome to a world without rules.",
    genres: ["Drama", "Action", "Crime", "Thriller"],
  },
  272: {
    runtime: 140,
    tagline: "Evil fears the knight.",
    genres: ["Action", "Crime", "Drama"],
  },
  49026: {
    runtime: 165,
    tagline: "The Legend Ends.",
    genres: ["Action", "Crime", "Drama", "Thriller"],
  },
  414906: {
    runtime: 176,
    tagline: "Unmask the truth.",
    genres: ["Crime", "Mystery", "Thriller"],
  },
  364: {
    runtime: 126,
    tagline: "The Bat, the Cat, the Penguin.",
    genres: ["Action", "Fantasy"],
  },
  693134: {
    runtime: 166,
    tagline: "Long live the fighters.",
    genres: ["Science Fiction", "Adventure"],
  },
  27205: {
    runtime: 148,
    tagline: "Your mind is the scene of the crime.",
    genres: ["Action", "Science Fiction", "Adventure"],
  },
  157336: {
    runtime: 169,
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    genres: ["Adventure", "Drama", "Science Fiction"],
  },
  496243: {
    runtime: 133,
    tagline: "Act like you own the place.",
    genres: ["Comedy", "Thriller", "Drama"],
  },
  100402: {
    runtime: null,
    tagline: null,
    genres: ["Animation", "Action"],
  },
};

const MOCK_MOVIE_VIDEOS: Record<number, MovieVideo[]> = {
  268: [
    {
      key: "vimeo-only-clip",
      name: "Behind the Scenes (Vimeo)",
      site: "Vimeo",
      type: "Featurette",
    },
    {
      key: "dgC9Q0uhX70",
      name: "Official Trailer",
      site: "YouTube",
      type: "Trailer",
    },
  ],
  155: [
    {
      key: "EXeTwQWrcwY",
      name: "Official Trailer",
      site: "YouTube",
      type: "Trailer",
    },
  ],
  272: [
    {
      key: "neY2xVmOfUM",
      name: "Official Trailer",
      site: "YouTube",
      type: "Trailer",
    },
  ],
  49026: [
    {
      key: "g8evyE9TuYk",
      name: "Official Trailer",
      site: "YouTube",
      type: "Trailer",
    },
  ],
  414906: [
    {
      key: "mqqft2x_Aa4",
      name: "Main Trailer",
      site: "YouTube",
      type: "Trailer",
    },
  ],
  693134: [
    {
      key: "Way9Dexny3w",
      name: "Official Trailer",
      site: "YouTube",
      type: "Trailer",
    },
  ],
  27205: [
    {
      key: "YoHD9XEInc0",
      name: "Official Trailer",
      site: "YouTube",
      type: "Trailer",
    },
  ],
  157336: [
    {
      key: "zSWdZVtXT7E",
      name: "Official Trailer",
      site: "YouTube",
      type: "Trailer",
    },
  ],
  496243: [
    {
      key: "5xH0HfJHsaY",
      name: "Official Trailer",
      site: "YouTube",
      type: "Trailer",
    },
  ],
  // Known movies intentionally omitted (e.g. 364, 414, 100402) return [] to cover the "no videos" case.
};

export function getMockMovieDetail(id: number): MovieDetail | null {
  const movie = MOCK_MOVIES_LIST.find((item) => item.id === id);
  if (!movie) {
    return null;
  }

  const extras = MOCK_MOVIE_EXTRAS[id] ?? {
    runtime: 105,
    tagline: null,
    genres: ["Action"],
  };

  return {
    ...movie,
    ...extras,
  };
}

export function getMockMovieVideos(id: number): MovieVideo[] | null {
  const exists = MOCK_MOVIES_LIST.some((item) => item.id === id);
  if (!exists) {
    return null;
  }

  return MOCK_MOVIE_VIDEOS[id] ?? [];
}
