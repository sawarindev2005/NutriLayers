import type { ComponentType } from 'react';
import { BreadSlice, BrownRice, CornCob, Oatmeal, Potato, RiceNoodles, Spaghetti, StickyRice, SweetPotato, WhiteRice } from './CarbModels';
import { BoiledEgg, ChickenBreast, ChickenThigh, PorkTenderloin, SalmonFillet, Shrimp, SquidRings, Steak, TilapiaFillet, Tofu } from './ProteinModels';
import {
  Almonds,
  AvocadoHalf,
  Broccoli,
  Cabbage,
  Carrot,
  CheddarWedge,
  ChineseKale,
  CoconutMilk,
  LongBeans,
  MorningGlory,
  OliveOil,
  Peanuts,
  Pumpkin,
  Spinach,
  Butter,
} from './ProduceModels';

/**
 * Maps `"model"` in src/data/catalog/*.json → the 3D component that draws it.
 * Same pattern as partRegistry.ts for the dishes.
 */
export const CATALOG_MODELS: Record<string, ComponentType> = {
  // carbs
  WhiteRice,
  BrownRice,
  StickyRice,
  BreadSlice,
  RiceNoodles,
  Spaghetti,
  Potato,
  SweetPotato,
  Oatmeal,
  CornCob,
  // protein
  ChickenBreast,
  ChickenThigh,
  PorkTenderloin,
  Steak,
  SalmonFillet,
  TilapiaFillet,
  Shrimp,
  BoiledEgg,
  Tofu,
  SquidRings,
  // fat
  AvocadoHalf,
  OliveOil,
  Peanuts,
  Almonds,
  Butter,
  CoconutMilk,
  CheddarWedge,
  // vegetables
  Broccoli,
  ChineseKale,
  MorningGlory,
  Carrot,
  LongBeans,
  Cabbage,
  Pumpkin,
  Spinach,
};
