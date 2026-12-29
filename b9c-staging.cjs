"use strict";
/*
 * iCHEF TIME TRUST B9C - banc de recette isole.
 * Nouveau fichier uniquement. Ne pas placer dans main ni demarrer un service existant.
 * Le code metier original reste inchange sur disque. Un runtime local est construit
 * a partir des empreintes validees du ZIP B9C. Aucun secret n'est inscrit dans ce fichier.
 */
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const os = require("node:os");
const assert = require("node:assert/strict");
const ROOT = __dirname;
const ORIGIN = "https://ichef-time-trust-b9c-staging.onrender.com";
const HOST = new URL(ORIGIN).hostname;
const DB = "ichef_time_trust_b9c_test";
const OTHER_DB = "ichef_time_trust_test";
const USER = "ichef_timetrust_b9c";
const CLUSTER = "cluster0.edm0hy3.mongodb.net";
const SHARDS = new Set([0,1,2].map(n => "ac-0s7rpwk-shard-00-0"+n+".edm0hy3.mongodb.net"));
const COOKIE = "__Host-ichef_b9c_gate";
const ALLOWED_ENV = new Set(["ICHEF_B9C_STAGE_PASSWORD","ICHEF_B9C_STAGE_GATE_SECRET"]);
const HASHES = {
  "Planning-RH-Premium.js": "cb047729908b2dd1d4b1798de4b50fdf709e9ce55aafd8f4ad1f572bb05ff876",
  "ichef-control-v320.js": "54f3ecd9bbecf870cbe7171c74b9fec74d500fb353bc3c412323b6c884eaa85f",
  "ichef-staff-192.png": "92da62a3449abb7b2520fd772b5dc76db0bc300196ddcb4494c04f3a87cda364",
  "ichef-staff-512.png": "9df1990c43f6584e7694f32dd0a876c66980960d676df9779af5846a34b7cafe",
  "ichef-staff-maskable-512.png": "9df1990c43f6584e7694f32dd0a876c66980960d676df9779af5846a34b7cafe",
  "ichef-staff.png": "5c07851cfb92552c78ac7bc1c75437d07e027c0ff65cda7716dc4de0d2e40c54",
  "icheflogo1.png": "b05039480821fd00168e6dc94a21d253513e5213f1a9db7a69a0ec71e3195034",
  "iichef-continuity-v333.js": "5d7fcb141b3d6be6c6e2932c0ec3f0ea9f9cfd739e085b833bfe7eb0bc90f20e",
  "logo-ichef.png": "7ca4603066a60cc3c6dc7d7bb92a08c1d7046b396e9c10609baeeca88fad7d25",
  "package.json": "7b12f6d86dc3028ca1c663375eb348bf3f4a1520c54bfed1e619aea80720f84b",
  "planning-rh/app.js": "a21eb75c7f758a9e167b8129bd1e72cf6c7770e8acc88a96dc38c35734b22bee",
  "planning-rh/icon-192.png": "fd57be92ec19502024a0b419e8ca2f0e8fd0e976dcb199445a12d7d8f9d1c238",
  "planning-rh/icon-512.png": "2f39c2742c696afaa94986836d604b1e898e75596cb21825eeb4850a55b6f18e",
  "planning-rh/index.html": "e413be414b68d0b047201d3d5ab315842e2dc4f1332a8c1ac65acd75b2dea3e0",
  "planning-rh/manifest.webmanifest": "f0a7f1d13a3245b653be75c8b2f4e0ae0a46357fc98acd480fc21c98e91e2054",
  "planning-rh/sw.js": "3d8e6b8ae724ae5c7b132d7e8e32fae48a0c2acb470d6f7d7f0cc3ba3709b0ef",
  "rh-assets-v264/rh-js-000-000-a90a0465287f.js": "a90a0465287f415e0883eb1b2502be44d96d8ff6a63c757faa3de924b8a88e54",
  "rh-assets-v264/rh-js-001-001-8ac8f21b3c28.js": "8ac8f21b3c285e4c9f6b1779051107ac470c53cc5bef8b73f6357249a84015e8",
  "rh-assets-v264/rh-js-002-002-f12e68067ab2.js": "f12e68067ab215178f1becea96065285f12fa87215355fd5dbb668609d4272c6",
  "rh-assets-v264/rh-js-004-005-8aba199ef937.js": "8aba199ef9372658d3b1f788bec216d2c1627f08d6e71d82fa612e7a0ccbfb7f",
  "rh-assets-v264/rh-js-007-009-253e1b68a8f6.js": "253e1b68a8f6a2ae3c189527305804d814054eaaed3c284a663a3a294a6cd82d",
  "rh-assets-v264/rh-js-010-010-c3a323ae8005.js": "c3a323ae8005d65353f401bef3d4b8af19e90207bffb3bb93938d10bb5aa759a",
