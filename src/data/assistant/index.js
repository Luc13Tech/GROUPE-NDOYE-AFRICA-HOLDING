// Base de connaissance de l'assistant GNAH (secours intégré au site).
// La version de référence vit dans la base de données et se gère depuis l'administration (rubrique « Assistant ») ;
// elle est chargée depuis data/seed.json par la synchronisation sans perte du backend.
import { KB_GROUPE } from './kb-groupe.js';
import { KB_IMMOBILIER } from './kb-immobilier.js';
import { KB_RESIDENCE } from './kb-residence.js';

export const ASSISTANT_KB = [...KB_GROUPE, ...KB_RESIDENCE, ...KB_IMMOBILIER];
