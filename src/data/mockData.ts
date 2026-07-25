export const structures = [
  { id: 'all', name: 'Toutes les structures' },
  { id: 'soleil', name: 'Les Petits Soleils' },
  { id: 'etoile', name: 'Crèche Étoile Filante' },
  { id: 'jardin', name: 'Le Jardin Enchanté' },
];

export const stats = [
  { id: 'enfants', label: 'Enfants présents', value: 142, delta: '+8%', color: '#40E0D0' },
  { id: 'taux', label: 'Taux de présence', value: 94, suffix: '%', delta: '+2%', color: '#66BB6A' },
  { id: 'messages', label: 'Messages parents', value: 37, delta: '+12', color: '#7B1FA2' },
  { id: 'incidents', label: 'Incidents du jour', value: 2, delta: '-1', color: '#E2725B' },
];

export const presenceData = [
  { jour: 'Lun', presents: 128, absents: 14 },
  { jour: 'Mar', presents: 135, absents: 7 },
  { jour: 'Mer', presents: 118, absents: 24 },
  { jour: 'Jeu', presents: 140, absents: 8 },
  { jour: 'Ven', presents: 142, absents: 6 },
];

export const activitesData = [
  { name: 'Repas', value: 38, color: '#FFD700' },
  { name: 'Siestes', value: 28, color: '#ADD8E6' },
  { name: 'Jeux', value: 22, color: '#98FF98' },
  { name: 'Santé', value: 12, color: '#E6E6FA' },
];

export const enfants = [
  {
    id: 1,
    nom: 'Emma Martin',
    age: '2 ans 4 mois',
    structure: 'Les Petits Soleils',
    statut: 'Présent',
    activite: 'Atelier peinture',
    photo: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=200&h=200&fit=crop&q=80',
  },
  {
    id: 2,
    nom: 'Lucas Bernard',
    age: '1 an 8 mois',
    structure: 'Crèche Étoile Filante',
    statut: 'Sieste',
    activite: 'Sieste calme',
    photo: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=200&h=200&fit=crop&q=80',
  },
  {
    id: 3,
    nom: 'Chloé Dubois',
    age: '3 ans 1 mois',
    structure: 'Le Jardin Enchanté',
    statut: 'Présent',
    activite: 'Jeux extérieurs',
    photo: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=200&h=200&fit=crop&q=80',
  },
  {
    id: 4,
    nom: 'Noah Petit',
    age: '2 ans 9 mois',
    structure: 'Les Petits Soleils',
    statut: 'Repas',
    activite: 'Déjeuner bio',
    photo: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=200&h=200&fit=crop&q=80',
  },
  {
    id: 5,
    nom: 'Léa Rousseau',
    age: '1 an 3 mois',
    structure: 'Crèche Étoile Filante',
    statut: 'Présent',
    activite: 'Éveil musical',
    photo: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=200&h=200&fit=crop&q=80',
  },
  {
    id: 6,
    nom: 'Adam Moreau',
    age: '3 ans 5 mois',
    structure: 'Le Jardin Enchanté',
    statut: 'Sorti',
    activite: 'Récupéré à 16h20',
    photo: 'https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=200&h=200&fit=crop&q=80',
  },
];

export const notifications = [
  {
    id: 1,
    parent: 'Mme Martin',
    message: 'Emma a bien mangé son déjeuner. Merci pour la photo !',
    heure: 'Il y a 12 min',
    type: 'message',
  },
  {
    id: 2,
    parent: 'M. Bernard',
    message: 'Rappel vaccination Lucas — dossier à compléter.',
    heure: 'Il y a 28 min',
    type: 'alerte',
  },
  {
    id: 3,
    parent: 'Mme Dubois',
    message: 'Chloé peut rester jusqu\u2019à 18h30 aujourd\u2019hui.',
    heure: 'Il y a 45 min',
    type: 'info',
  },
  {
    id: 4,
    parent: 'Famille Petit',
    message: 'Facture de mars disponible dans l\u2019espace parents.',
    heure: 'Il y a 1 h',
    type: 'facture',
  },
];

export const evenements = [
  { heure: '08:30', titre: 'Accueil des enfants', lieu: 'Hall principal' },
  { heure: '10:00', titre: 'Atelier sensoriel', lieu: 'Salle jaune' },
  { heure: '12:00', titre: 'Repas du midi', lieu: 'Réfectoire' },
  { heure: '13:30', titre: 'Temps de sieste', lieu: 'Dortoirs' },
  { heure: '16:00', titre: 'Goûter & jeux libres', lieu: 'Cour extérieure' },
];

export const gallery = [
  'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=600&h=400&fit=crop&q=80',
];
