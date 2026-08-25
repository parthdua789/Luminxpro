import { MotorcycleModel } from '../types';

export const MOTORCYCLE_DATABASE: MotorcycleModel[] = [
  // Royal Enfield
  {
    brand: 'Royal Enfield',
    model: 'Himalayan 450 / 411',
    years: '2016-2026',
    bracketSize: '22mm Crash Bar / Fork Clamp',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },
  {
    brand: 'Royal Enfield',
    model: 'Interceptor 650 / Continental GT 650',
    years: '2018-2026',
    bracketSize: '7-inch Bucket Direct H4 + 22mm Crash Bar',
    recommendedProducts: ['aeromatrix-7inch', 'x-series-aux', 'apex-pulse-indicators'],
  },
  {
    brand: 'Royal Enfield',
    model: 'Hunter 350 / Classic 350 / Bullet',
    years: '2010-2026',
    bracketSize: '7-inch Bucket Direct H4',
    recommendedProducts: ['aeromatrix-7inch', 'phantom-lightbar', 'apex-pulse-indicators'],
  },
  {
    brand: 'Royal Enfield',
    model: 'Super Meteor 650 / Shotgun 650',
    years: '2023-2026',
    bracketSize: '25mm Engine Guard',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },

  // KTM
  {
    brand: 'KTM',
    model: '390 Adventure / 250 Adventure',
    years: '2020-2026',
    bracketSize: '22mm Upper Crash Bar',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },
  {
    brand: 'KTM',
    model: 'Duke 390 / Duke 250 / Duke 200',
    years: '2017-2026',
    bracketSize: 'Fork Mount / Frame Slider Mount',
    recommendedProducts: ['phantom-lightbar', 'x-series-aux', 'apex-pulse-indicators'],
  },
  {
    brand: 'KTM',
    model: '890 Adventure R / 1290 Super Adventure',
    years: '2019-2026',
    bracketSize: '25mm Crash Bar Clamp',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },

  // BMW Motorrad
  {
    brand: 'BMW',
    model: 'R 1250 GS / R 1300 GS / R 1200 GS',
    years: '2014-2026',
    bracketSize: '25mm Crash Bar / OEM Auxiliary Bracket',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },
  {
    brand: 'BMW',
    model: 'G 310 GS / G 310 R',
    years: '2018-2026',
    bracketSize: '22mm Crash Bar / Fork Clamp',
    recommendedProducts: ['x-series-aux', 'phantom-lightbar', 'vortex-fog'],
  },
  {
    brand: 'BMW',
    model: 'F 900 XR / S 1000 XR',
    years: '2020-2026',
    bracketSize: 'Fairing Subframe Mount',
    recommendedProducts: ['x-series-aux', 'phantom-lightbar'],
  },

  // Kawasaki
  {
    brand: 'Kawasaki',
    model: 'Versys 650 / Versys 1000',
    years: '2015-2026',
    bracketSize: '22mm Crash Bar / Under-Beak Mount',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },
  {
    brand: 'Kawasaki',
    model: 'Ninja 400 / Ninja 650 / ZX-6R',
    years: '2018-2026',
    bracketSize: 'Mirror Stem / Fork Lower Clamp',
    recommendedProducts: ['phantom-lightbar', 'apex-pulse-indicators'],
  },
  {
    brand: 'Kawasaki',
    model: 'Z900 / Z650 / Z400',
    years: '2017-2026',
    bracketSize: 'Radiator Guard / Frame Slider Clamp',
    recommendedProducts: ['x-series-aux', 'phantom-lightbar', 'apex-pulse-indicators'],
  },

  // Triumph
  {
    brand: 'Triumph',
    model: 'Tiger 900 / Tiger 1200 / Tiger Sport 660',
    years: '2020-2026',
    bracketSize: '22mm Upper Engine Bar',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },
  {
    brand: 'Triumph',
    model: 'Bonneville T100 / T120 / Speed Twin',
    years: '2016-2026',
    bracketSize: '7-inch Bucket Direct H4',
    recommendedProducts: ['aeromatrix-7inch', 'x-series-aux', 'apex-pulse-indicators'],
  },
  {
    brand: 'Triumph',
    model: 'Scrambler 400X / Speed 400',
    years: '2023-2026',
    bracketSize: '22mm Crash Bar / Fork Clamp',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'phantom-lightbar'],
  },

  // Yamaha
  {
    brand: 'Yamaha',
    model: 'MT-15 / MT-03 / MT-07 / MT-09',
    years: '2019-2026',
    bracketSize: 'Fork Clamp / Frame Slider Mount',
    recommendedProducts: ['phantom-lightbar', 'x-series-aux', 'apex-pulse-indicators'],
  },
  {
    brand: 'Yamaha',
    model: 'YZF R15 V4 / R3 / R7',
    years: '2018-2026',
    bracketSize: 'Fairing Stay Mount',
    recommendedProducts: ['phantom-lightbar', 'apex-pulse-indicators'],
  },
  {
    brand: 'Yamaha',
    model: 'Ténéré 700',
    years: '2019-2026',
    bracketSize: '22mm Crash Bar / Rally Tower Clamp',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },

  // Honda
  {
    brand: 'Honda',
    model: 'Transalp XL750 / Africa Twin CRF1100L',
    years: '2020-2026',
    bracketSize: '25mm Crash Bar',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },
  {
    brand: 'Honda',
    model: 'CB350 H\'ness / CB350RS',
    years: '2020-2026',
    bracketSize: '7-inch Bucket Direct H4 + 22mm Crash Bar',
    recommendedProducts: ['aeromatrix-7inch', 'x-series-aux', 'apex-pulse-indicators'],
  },
  {
    brand: 'Honda',
    model: 'CB500X / NX500',
    years: '2021-2026',
    bracketSize: '22mm Engine Guard',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },

  // Ducati
  {
    brand: 'Ducati',
    model: 'Multistrada V4 / DesertX',
    years: '2021-2026',
    bracketSize: '25mm Crash Bar / Subframe Mount',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },
  {
    brand: 'Ducati',
    model: 'Scrambler 800 / 1100',
    years: '2015-2026',
    bracketSize: '7-inch Headlight Bucket + Fork Clamps',
    recommendedProducts: ['aeromatrix-7inch', 'phantom-lightbar'],
  },

  // Harley-Davidson
  {
    brand: 'Harley-Davidson',
    model: 'Pan America 1250',
    years: '2021-2026',
    bracketSize: 'Radiator Bar / Engine Guard',
    recommendedProducts: ['x-series-aux', 'vortex-fog', 'smartpro-harness'],
  },
  {
    brand: 'Harley-Davidson',
    model: 'Sportster S / Iron 883 / Forty-Eight',
    years: '2012-2026',
    bracketSize: 'Fork Clamps 39mm/49mm',
    recommendedProducts: ['aeromatrix-7inch', 'x-series-aux', 'apex-pulse-indicators'],
  },
];

export const BIKE_BRANDS = Array.from(new Set(MOTORCYCLE_DATABASE.map(b => b.brand)));
export const MOTORCYCLE_BRANDS = BIKE_BRANDS;

export interface BracketSpec {
  name: string;
  size: string;
  typicalLocation: string;
  compatibleModels: string[];
}

export const BRACKET_SIZES: BracketSpec[] = [
  {
    name: '22mm (7/8") Crash Bar Clamps',
    size: '22mm',
    typicalLocation: 'Standard crash guards & engine guards (Himalayan, KTM ADV, Versys 650)',
    compatibleModels: ['Royal Enfield Himalayan', 'KTM 390 Adventure', 'Triumph Scrambler 400X', 'BMW G 310 GS'],
  },
  {
    name: '25mm (1.0") Heavy Engine Guards',
    size: '25mm',
    typicalLocation: 'Touring & Super-adventure guards (BMW GS 1250/1300, Africa Twin, Tiger 900)',
    compatibleModels: ['BMW R 1250 GS', 'Honda Africa Twin', 'Triumph Tiger 900', 'Ducati Multistrada'],
  },
  {
    name: '28mm (1-1/8") Oversized Tubing',
    size: '28mm',
    typicalLocation: 'Tapered handlebar mounting or custom scrambler subframes',
    compatibleModels: ['Custom Scrambler', 'Rally Raid Tower', 'Husqvarna Norden 901'],
  },
  {
    name: '32mm (1-1/4") Cruiser Highway Bars',
    size: '32mm',
    typicalLocation: 'Cruiser engine guards (Harley-Davidson, Super Meteor 650)',
    compatibleModels: ['Harley-Davidson Sportster', 'RE Super Meteor 650', 'Indian Scout'],
  },
  {
    name: '39mm - 43mm Inverted Fork Clamps',
    size: '39-43mm',
    typicalLocation: 'Direct front fork leg mounting for naked and sportbikes (Duke 390, MT-15)',
    compatibleModels: ['KTM Duke 390', 'Yamaha MT-15', 'Kawasaki Z900', 'Honda CB300R'],
  },
];
