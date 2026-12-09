export const CARS = [
  {
    id: 'ferrari-sf90', brand: 'Ferrari', model: 'SF90 Stradale', year: 2023, country: 'Italy',
    hp: 986, zeroTo100: 2.5, topSpeed: 340, engine: '4.0L V8 + 3 electric motors', price: 524000, weight: 1570,
    color: '#b3261e', note: 'The first series-production Ferrari with a plug-in hybrid drivetrain.',
  },
  {
    id: 'lamborghini-revuelto', brand: 'Lamborghini', model: 'Revuelto', year: 2024, country: 'Italy',
    hp: 1001, zeroTo100: 2.5, topSpeed: 350, engine: '6.5L V12 + 3 electric motors', price: 608000, weight: 1772,
    color: '#c8a24a', note: 'A naturally aspirated V12 kept alive by three electric motors.',
  },
  {
    id: 'mclaren-750s', brand: 'McLaren', model: '750S', year: 2023, country: 'United Kingdom',
    hp: 740, zeroTo100: 2.8, topSpeed: 332, engine: '4.0L twin-turbo V8', price: 331000, weight: 1389,
    color: '#e2701f', note: 'Lightest in its class, built around a carbon monocoque.',
  },
  {
    id: 'porsche-911-turbo-s', brand: 'Porsche', model: '911 Turbo S', year: 2024, country: 'Germany',
    hp: 641, zeroTo100: 2.7, topSpeed: 330, engine: '3.7L twin-turbo flat-six', price: 232000, weight: 1640,
    color: '#8f8f96', note: 'The everyday supercar: all-wheel drive, two seats in the back.',
  },
  {
    id: 'bugatti-chiron', brand: 'Bugatti', model: 'Chiron Super Sport', year: 2022, country: 'France',
    hp: 1578, zeroTo100: 2.4, topSpeed: 440, engine: '8.0L quad-turbo W16', price: 3900000, weight: 1995,
    color: '#2f5d8a', note: 'Sixteen cylinders, four turbos, and a top speed north of 400 km/h.',
  },
  {
    id: 'koenigsegg-jesko', brand: 'Koenigsegg', model: 'Jesko Absolut', year: 2023, country: 'Sweden',
    hp: 1600, zeroTo100: 2.5, topSpeed: 483, engine: '5.0L twin-turbo V8', price: 3400000, weight: 1320,
    color: '#4b6b57', note: 'Built for one number: the highest top speed of any road car.',
  },
  {
    id: 'aston-valkyrie', brand: 'Aston Martin', model: 'Valkyrie', year: 2022, country: 'United Kingdom',
    hp: 1160, zeroTo100: 2.6, topSpeed: 350, engine: '6.5L V12 + KERS', price: 3200000, weight: 1030,
    color: '#2c6e63', note: 'A Formula One car with number plates and a passenger seat.',
  },
  {
    id: 'corvette-z06', brand: 'Chevrolet', model: 'Corvette Z06', year: 2023, country: 'United States',
    hp: 670, zeroTo100: 2.6, topSpeed: 314, engine: '5.5L flat-plane V8', price: 112000, weight: 1560,
    color: '#c9a227', note: 'A flat-plane crank V8 that revs to 8,600 rpm, at a fraction of the price.',
  },
  {
    id: 'nissan-gtr', brand: 'Nissan', model: 'GT-R Nismo', year: 2024, country: 'Japan',
    hp: 600, zeroTo100: 2.8, topSpeed: 315, engine: '3.8L twin-turbo V6', price: 223000, weight: 1720,
    color: '#5c6470', note: 'All-wheel drive and a reputation built on launch control.',
  },
  {
    id: 'pagani-huayra', brand: 'Pagani', model: 'Huayra Roadster', year: 2021, country: 'Italy',
    hp: 764, zeroTo100: 3.0, topSpeed: 350, engine: '6.0L twin-turbo V12', price: 2400000, weight: 1280,
    color: '#6c4a8a', note: 'Active aerodynamics and a body of exposed carbon fibre.',
  },
];

export const COUNTRIES = ['All', ...Array.from(new Set(CARS.map((car) => car.country)))];

export const money = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
