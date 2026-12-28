import type { Scene } from "./Street";

// Paint colors borrowed from real San Francisco streets.
const rose = "#d8917f";
const butter = "#ecca8b";
const sage = "#9dbb9c";
const sky = "#8fb4c9";
const cream = "#efe2cc";
const plum = "#9b7f95";
const brick = "#b8694f";
const white = "#e6e9e4";
const teal = "#5f9a9a";

export const HOME_SCENE: Scene = {
  buildings: [
    { k: "marina", c: cream, lit: [1] },
    { k: "victorian", c: sage, lit: [0] },
    { k: "edwardian", c: rose, shop: "dental", lit: [2] },
    { k: "victorian", c: sky, lit: [1, 5] },
    { k: "edwardian", c: butter, shop: "office", lit: [1, 4] },
    { k: "doelger", c: white, lit: [1] },
    { k: "warehouse", c: brick, shop: "studio", lit: [1, 5] },
  ],
  trees: [0.128, 0.72],
  lamps: [0.249],
};

export const SERVICE_SCENES = {
  office: {
    buildings: [
      { k: "victorian", c: sage, lit: [0] },
      { k: "edwardian", c: butter, shop: "office", lit: [2, 4] },
      { k: "warehouse", c: brick, shop: "studio", lit: [1, 3] },
      { k: "edwardian", c: rose, shop: "dental", lit: [0] },
      { k: "ribbon", c: white, shop: "office", lit: [2, 5] },
    ],
    trees: [0.075],
    lamps: [0.655],
  },
  dental: {
    buildings: [
      { k: "victorian", c: sky, lit: [1] },
      { k: "edwardian", c: rose, shop: "dental", lit: [2] },
      { k: "ribbon", c: white, shop: "dental", lit: [4] },
      { k: "victorian", c: butter, lit: [0, 5] },
    ],
    lamps: [0.46],
  },
  studio: {
    buildings: [
      { k: "marina", c: cream, lit: [0] },
      { k: "warehouse", c: brick, shop: "studio", lit: [0, 4] },
      { k: "edwardian", c: teal, shop: "studio", lit: [3] },
      { k: "victorian", c: rose, lit: [2] },
    ],
    trees: [0.11],
  },
  salon: {
    buildings: [
      { k: "victorian", c: butter, lit: [5] },
      { k: "edwardian", c: plum, shop: "salon", lit: [1] },
      { k: "edwardian", c: sky, shop: "salon", lit: [2, 4] },
      { k: "marina", c: cream, lit: [1] },
    ],
    lamps: [0.5],
  },
  house: {
    buildings: [
      { k: "doelger", c: butter },
      { k: "victorian", c: sage },
      { k: "victorian", c: rose },
      { k: "marina", c: cream },
      { k: "edwardian", c: sky },
      { k: "doelger", c: white },
    ],
    trees: [0.16, 0.62],
  },
  deep: {
    buildings: [
      { k: "victorian", c: sky },
      { k: "edwardian", c: cream },
      { k: "victorian", c: rose },
      { k: "doelger", c: sage },
    ],
    trees: [0.56],
  },
  moveout: {
    buildings: [
      { k: "edwardian", c: sage },
      { k: "apartment", c: cream },
      { k: "apartment", c: rose },
      { k: "victorian", c: butter },
    ],
    lamps: [0.3],
  },
} satisfies Record<string, Scene>;

export const AREA_SCENES = {
  "marina-cow-hollow": {
    buildings: [
      { k: "marina", c: cream },
      { k: "marina", c: "#e3b9a4" },
      { k: "edwardian", c: sky, shop: "studio" },
      { k: "marina", c: butter },
    ],
    trees: [0.245],
  },
  "noe-valley": {
    buildings: [
      { k: "victorian", c: rose },
      { k: "victorian", c: sage },
      { k: "edwardian", c: butter, shop: "dental" },
      { k: "victorian", c: sky },
    ],
    trees: [0.225],
  },
  "nob-hill-russian-hill": {
    buildings: [
      { k: "apartment", c: cream },
      { k: "edwardian", c: plum, shop: "office" },
      { k: "apartment", c: "#c9917a" },
      { k: "victorian", c: white },
    ],
    lamps: [0.02],
  },
  "sunset-west-portal": {
    buildings: [
      { k: "doelger", c: butter },
      { k: "doelger", c: sage },
      { k: "doelger", c: rose },
      { k: "doelger", c: white },
      { k: "doelger", c: sky },
    ],
  },
  "mission-bernal-heights": {
    buildings: [
      { k: "edwardian", c: teal, shop: "salon" },
      { k: "victorian", c: butter },
      { k: "edwardian", c: rose, shop: "office" },
      { k: "victorian", c: plum },
    ],
    trees: [0.47],
  },
  soma: {
    buildings: [
      { k: "warehouse", c: brick, shop: "office" },
      { k: "apartment", c: white },
      { k: "warehouse", c: "#a98a72", shop: "studio" },
    ],
    lamps: [0.385],
  },
  "daly-city": {
    buildings: [
      { k: "westlake", c: sage },
      { k: "westlake", c: butter },
      { k: "westlake", c: sky },
      { k: "westlake", c: rose },
      { k: "westlake", c: cream },
    ],
  },
  "south-san-francisco": {
    buildings: [
      { k: "westlake", c: cream },
      { k: "ribbon", c: white, shop: "office" },
      { k: "ribbon", c: teal, shop: "dental" },
    ],
    trees: [0.03],
  },
} satisfies Record<string, Scene>;
