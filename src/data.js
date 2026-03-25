import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY);
export const POLES = {
  b:        { label:"Permis B",         color:"#D42020", bg:"#FAD8D8", icon:"🚗" },
  moto:     { label:"Permis Moto (A2)", color:"#4A6A9A", bg:"#D4E0F4", icon:"🏍️" },
  code:     { label:"Code de la route", color:"#2A8A5A", bg:"#D0EDD0", icon:"📚" },
  conduite: { label:"Conduite accomp.", color:"#8A5A1A", bg:"#F0E4CC", icon:"👨‍👧" },
};
export const CLIENT_TYPES = {
  lyceen:    { label:"Lycéen / Étudiant",color:"#D42020", bg:"#FAD8D8" },
  jeune:     { label:"Jeune actif",      color:"#4A6A9A", bg:"#D4E0F4" },
  adulte:    { label:"Adulte / Reprise", color:"#2A8A5A", bg:"#D0EDD0" },
  entreprise:{ label:"Entreprise (CPF)", color:"#8A5A1A", bg:"#F0E4CC" },
};
export const initClients = [
  { id:1,  nom:"Hugo Martin",          ville:"Rennes (35)",    contact:"06 11 22 33 44",              siren:"",          type:"lyceen",     acquisition:"Recommandation",  ca:1680, derniereCommande:"2025-07-20", notes:"17 ans — conduite accompagnée. Parents motivés. 12h effectuées.", pole:"conduite" },
  { id:2,  nom:"Emma Leclerc",         ville:"Rennes (35)",    contact:"06 55 44 33 22",              siren:"",          type:"lyceen",     acquisition:"Instagram",       ca:1480, derniereCommande:"2025-07-15", notes:"18 ans. Permis B classique. Plutôt bonne élève.",                pole:"b" },
  { id:3,  nom:"M. Fontaine Antoine",  ville:"Cesson (35)",    contact:"06 77 88 99 00",              siren:"",          type:"adulte",     acquisition:"Google",          ca:2200, derniereCommande:"2025-07-10", notes:"Reprise permis après 10 ans sans conduire. Besoin de confiance.", pole:"b" },
  { id:4,  nom:"Loïc Dupont",         ville:"Rennes (35)",    contact:"06 33 22 11 00",              siren:"",          type:"jeune",      acquisition:"Bouche-à-oreille",ca:980,  derniereCommande:"2025-07-05", notes:"Code réussi 1ère tentative. 8h de conduite restantes.",          pole:"b" },
  { id:5,  nom:"Laure Bernard",        ville:"Bruz (35)",      contact:"06 12 34 56 78",              siren:"",          type:"jeune",      acquisition:"Site web",        ca:1200, derniereCommande:"2025-07-22", notes:"Permis A2 après B. Déjà 5h de plateau.",                        pole:"moto" },
  { id:6,  nom:"Tech Bretagne SARL",   ville:"Rennes (35)",    contact:"DRH — 02 99 11 22 33",        siren:"412001111", type:"entreprise", acquisition:"CPF",             ca:8400, derniereCommande:"2025-06-30", notes:"CPF collectif — 6 salariés en formation. Permis B et CACES.",   pole:"b" },
  { id:7,  nom:"Sofia Ndiaye",         ville:"Saint-Grégoire (35)",contact:"06 88 77 66 55",          siren:"",          type:"lyceen",     acquisition:"Réseaux sociaux", ca:800,  derniereCommande:"2025-07-18", notes:"Code de la route — formation en cours. 2 examens blancs OK.",   pole:"code" },
];
export const INFOGRAPHIE_CATS = ["Permis B","Permis Moto A2","Code de la route","Conduite accompagnée","Permis C (PL)"];
export const initProjets = [
  { id:1, pole:"b",        nom:"Permis B — Emma Leclerc (24h restantes)",          client:2, statut:"En cours",  datedemande:"2025-05-10", date:"2025-09-15", montant:1480,  heures:24, heuresSaisies:10, responsable:"Mathieu (moniteur)", desc:"Formation permis B. 34h total. Code OK. 10h effectuées. Examen planifié sept.", avancement:42, adresse:"Auto-école", dateConfirmee:false, sav:false },
  { id:2, pole:"conduite", nom:"Conduite accompagnée — Hugo Martin (20h restantes)",client:1, statut:"En cours",  datedemande:"2025-01-15", date:"2026-01-15", montant:1680,  heures:30, heuresSaisies:12, responsable:"Claire (monitrice)", desc:"AAC 17 ans. 30h moniteur + accompagnement parents. 12h effectuées.", avancement:40, adresse:"Auto-école", dateConfirmee:true,  sav:false },
  { id:3, pole:"b",        nom:"Permis B reprise — M. Fontaine (12h)",              client:3, statut:"Planifié",  datedemande:"2025-07-15", date:"2025-10-01", montant:2200,  heures:20, heuresSaisies:0,  responsable:"Mathieu (moniteur)", desc:"20h reprise après interruption. Évaluation diagnostique faite.", avancement:0,  adresse:"Auto-école", dateConfirmee:true,  sav:false },
  { id:4, pole:"moto",     nom:"Permis A2 — Laure Bernard (15h restantes)",         client:5, statut:"En cours",  datedemande:"2025-06-01", date:"2025-08-20", montant:1200,  heures:20, heuresSaisies:5,  responsable:"Julien (moto)",      desc:"Permis A2 — BSD passé. Maniabilité + plateau + 15h restantes.", avancement:25, adresse:"Auto-école", dateConfirmee:true,  sav:false },
  { id:5, pole:"code",     nom:"Code de la route — Sofia Ndiaye",                   client:7, statut:"En cours",  datedemande:"2025-06-20", date:"2025-08-01", montant:800,   heures:0,  heuresSaisies:0,  responsable:"Accueil",            desc:"Accès ENR + 2 examens blancs réussis. Examen officiel planifié.", avancement:60, adresse:"Auto-école", dateConfirmee:true,  sav:false },
  { id:6, pole:"b",        nom:"Formation CPF — Tech Bretagne 6 salariés",          client:6, statut:"Planifié",  datedemande:"2025-07-10", date:"2025-12-31", montant:8400,  heures:144,heuresSaisies:0,  responsable:"Mathieu (moniteur)", desc:"6 permis B via CPF. Planning étalé sur 5 mois.", avancement:0,  adresse:"Auto-école", dateConfirmee:true,  sav:false },
];
export const initStocks = [
  { id:1,  nom:"Livret code de la route 2025",        categorie:"Pédagogie",  pole:"code",     qty:24,  unite:"u",  seuil:10, prixAchat:12,  fournisseur:"Codes Rousseau" },
  { id:2,  nom:"Licences ENR (e-learning code)",      categorie:"Digital",    pole:"code",     qty:15,  unite:"licence",seuil:5,prixAchat:18,  fournisseur:"Auto-École Facile" },
  { id:3,  nom:"Carnets de bord élève",               categorie:"Documents",  pole:"b",        qty:30,  unite:"u",  seuil:10, prixAchat:3.5, fournisseur:"Papeterie" },
  { id:4,  nom:"Cônes de signalisation (jeu 10)",     categorie:"Matériel",   pole:"b",        qty:3,   unite:"jeu",seuil:1,  prixAchat:28,  fournisseur:"Signaux Girod" },
  { id:5,  nom:"Palettes pédagogiques manœuvre",      categorie:"Matériel",   pole:"b",        qty:4,   unite:"u",  seuil:2,  prixAchat:45,  fournisseur:"Matériel Auto-École" },
  { id:6,  nom:"Huile moteur véhicule école 5L",      categorie:"Entretien",  pole:"b",        qty:6,   unite:"bidon",seuil:2, prixAchat:28,  fournisseur:"Total" },
  { id:7,  nom:"Casques moto taille M (élève)",       categorie:"EPI moto",   pole:"moto",     qty:4,   unite:"u",  seuil:2,  prixAchat:85,  fournisseur:"Arai" },
  { id:8,  nom:"Gants moto élève (paires)",           categorie:"EPI moto",   pole:"moto",     qty:6,   unite:"paire",seuil:3, prixAchat:35,  fournisseur:"DXR" },
];
export const initFactures = [
  { id:"F-2025-021", client:2, pole:"b",        montant:1480,  emise:"2025-05-10", echeance:"2025-05-10", statut:"Payée",      desc:"Formation permis B — Emma Leclerc (forfait complet)" },
  { id:"F-2025-022", client:1, pole:"conduite", montant:1680,  emise:"2025-01-15", echeance:"2025-01-15", statut:"Payée",      desc:"Formation AAC — Hugo Martin (forfait complet)" },
  { id:"F-2025-023", client:3, pole:"b",        montant:2200,  emise:"2025-07-15", echeance:"2025-07-15", statut:"En attente", desc:"Formation reprise permis B — M. Fontaine (CB)" },
  { id:"F-2025-024", client:6, pole:"b",        montant:8400,  emise:"2025-07-10", echeance:"2025-08-10", statut:"En attente", desc:"Formation CPF — Tech Bretagne 6 permis (OPCO)" },
  { id:"F-2025-025", client:7, pole:"code",     montant:800,   emise:"2025-06-20", echeance:"2025-06-20", statut:"Payée",      desc:"Formation code de la route ENR — Sofia Ndiaye" },
];
export const initArchives = [
  { id:101, pole:"b", nom:"Permis B — Romain Duval (admis 1ère tentative)", client:4, dateDebut:"2025-03-01", dateFin:"2025-06-28", montant:1380, heuresSaisies:28, responsable:"Mathieu", adresse:"Auto-école", desc:"28h de conduite + 2 examens blancs. Admis du 1er coup !", bilan:"Élève sérieux et appliqué. Beau résultat.", photos:[], docs:[{nom:"Résultat examen.pdf",type:"pv",url:""},{nom:"Facture F-2025-014.pdf",type:"facture",url:""}], accesPosteur:null, sav:false, notesSav:"", avancement:100 },
];
export const initAO = [
  { id:1, titre:"Formation permis B — Pôle Emploi Bretagne", donneur:"Pôle Emploi 35", montantEstime:35000, dateLimite:"2025-09-01", statut:"En cours de réponse", description:"Marché formation permis B demandeurs d'emploi. 25 permis minimum.", notes:"Dossier en cours. Priorité agréments.", pieces:{dc1:true,dc2:true,kbis:true,rc:true,urssaf:true,fisc:false,memo:false,refs:false,devis:true,assur:false} },
];
export const initDevis = [
  { id:1, numero:"DEV-2025-001", client:6, statut:"Accepté", dateCreation:"2025-07-10", dateValidite:"2025-08-10", objet:"Formation permis B CPF — 6 salariés Tech Bretagne", notes:"Financement OPCO validé. Démarrage août.", lignes:[{id:1,desc:"Formation permis B (34h + code) par salarié",qte:6,unite:"salarié",prixUnit:1400,tva:20}] },
];
export const initCommandes3d = [
  { id:"EXA-2025-001", client:2, statut:"Payé",    datedemande:"2025-07-10", date:"2025-07-10", montant:30,  benefice:30, ville:"Rennes", desc:"Examen blanc code — Emma Leclerc (résultat 39/40).",       service:"Examen blanc" },
  { id:"EXA-2025-002", client:7, statut:"Payé",    datedemande:"2025-07-18", date:"2025-07-18", montant:30,  benefice:30, ville:"Rennes", desc:"Examen blanc code — Sofia Ndiaye (résultat 37/40).",       service:"Examen blanc" },
  { id:"EXA-2025-003", client:4, statut:"Confirmé",datedemande:"2025-07-20", date:"2025-07-25", montant:180, benefice:180,ville:"Rennes", desc:"Présentation examen permis B IDIDEV — Loïc Dupont.",        service:"Présentation examen" },
];
export const initFluxInterpoles = [];
export const initEquipes = [
  { id:1, nom:"Équipe permis B",  responsable:"Mathieu Garnier", membres:["Mathieu Garnier","Claire Pons"],  couleur:"#D42020", poles:["b","conduite"] },
  { id:2, nom:"Moto + Code",      responsable:"Julien Ménil",    membres:["Julien Ménil","Accueil"],         couleur:"#4A6A9A", poles:["moto","code"] },
];
export const chantiersMap = [
  { id:1, nom:"Formation Emma Leclerc", adresse:"Auto-École, Rennes (35)", lat:48.1173, lng:-1.6778, statut:"En cours", pole:"b" },
  { id:4, nom:"Formation Laure Bernard — Moto", adresse:"Circuit moto, Rennes", lat:48.1200, lng:-1.6800, statut:"En cours", pole:"moto" },
];
export const initPoseurs = [
  { id:1, token:"MON-001", nom:"Mathieu Garnier",role:"Moniteur permis B",  email:"m.garnier@autoecole.fr",tel:"06 60 70 80 01", avatar:"MG", couleur:"#D42020", chantiers:[1,2,3,6], stats:{chantiersFaits:88,caGenere:112000,savOuverts:0,noteMoyenne:4.9} },
  { id:2, token:"MON-002", nom:"Claire Pons",    role:"Monitrice B / AAC",  email:"c.pons@autoecole.fr",   tel:"06 60 70 80 02", avatar:"CP", couleur:"#8A5A1A", chantiers:[1,2],     stats:{chantiersFaits:62,caGenere:78000, savOuverts:0,noteMoyenne:5.0} },
  { id:3, token:"MON-003", nom:"Julien Ménil",   role:"Moniteur moto",      email:"j.menil@autoecole.fr",  tel:"06 60 70 80 03", avatar:"JM", couleur:"#4A6A9A", chantiers:[4],       stats:{chantiersFaits:38,caGenere:42000, savOuverts:0,noteMoyenne:4.8} },
  { id:4, token:"ADM-001", nom:"Nathalie Bertin",role:"Accueil / Admin",    email:"n.bertin@autoecole.fr", tel:"06 60 70 80 04", avatar:"NB", couleur:"#2A8A5A", chantiers:[],        stats:{chantiersFaits:0, caGenere:0,     savOuverts:0,noteMoyenne:5.0} },
];
export const services = [
  { id:1, nom:"Heure de conduite B",          pole:"b",        tarif:55,  unite:"heure",  desc:"Avec moniteur, double commande" },
  { id:2, nom:"Forfait permis B complet",     pole:"b",        tarif:1290,unite:"forfait",desc:"20h + code + 2 examens blancs" },
  { id:3, nom:"Formation conduite accomp.",   pole:"conduite", tarif:1450,unite:"forfait",desc:"30h + livret + rendez-vous préalable" },
  { id:4, nom:"Heure de conduite moto",       pole:"moto",     tarif:62,  unite:"heure",  desc:"Avec moniteur, circuit + plateau" },
  { id:5, nom:"Formation code ENR",           pole:"code",     tarif:299, unite:"forfait",desc:"Accès illimité 3 mois + livret" },
  { id:6, nom:"Examen blanc code",            pole:"code",     tarif:30,  unite:"passage",desc:"Conditions réelles IDIDEV" },
];
