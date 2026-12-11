type Animal = { name: string; feminine: boolean };
type Adjective = { masculine: string; feminine: string };

const _ANIMALS: Animal[] = [
  { name: "Hibou", feminine: false },
  { name: "Lapin", feminine: false },
  { name: "Renard", feminine: false },
  { name: "Phoque", feminine: false },
  { name: "Loup", feminine: false },
  { name: "Ours", feminine: false },
  { name: "Aigle", feminine: false },
  { name: "Tigre", feminine: false },
  { name: "Lion", feminine: false },
  { name: "Castor", feminine: false },
  { name: "Blaireau", feminine: false },
  { name: "Sanglier", feminine: false },
  { name: "Faucon", feminine: false },
  { name: "Loutre", feminine: true },
  { name: "Tortue", feminine: true },
  { name: "Panthère", feminine: true },
  { name: "Chouette", feminine: true },
  { name: "Gazelle", feminine: true },
  { name: "Baleine", feminine: true },
  { name: "Girafe", feminine: true },
];

const _ADJECTIVES: Adjective[] = [
  { masculine: "rapide", feminine: "rapide" },
  { masculine: "vigoureux", feminine: "vigoureuse" },
  { masculine: "puissant", feminine: "puissante" },
  { masculine: "costaud", feminine: "costaude" },
  { masculine: "sublime", feminine: "sublime" },
  { masculine: "rusé", feminine: "rusée" },
  { masculine: "intrépide", feminine: "intrépide" },
  { masculine: "féroce", feminine: "féroce" },
  { masculine: "agile", feminine: "agile" },
  { masculine: "malin", feminine: "maligne" },
  { masculine: "téméraire", feminine: "téméraire" },
  { masculine: "redoutable", feminine: "redoutable" },
  { masculine: "majestueux", feminine: "majestueuse" },
  { masculine: "farouche", feminine: "farouche" },
  { masculine: "invincible", feminine: "invincible" },
  { masculine: "fougueux", feminine: "fougueuse" },
  { masculine: "vaillant", feminine: "vaillante" },
  { masculine: "audacieux", feminine: "audacieuse" },
  { masculine: "flamboyant", feminine: "flamboyante" },
  { masculine: "légendaire", feminine: "légendaire" },
];

const _randomIndex = (length: number) => Math.floor(Math.random() * length);

/** Two random team names like "Renard rusé" / "Loutre vigoureuse", never with the same animal. */
export const suggestTeamNames = (): [string, string] => {
  const first = _randomIndex(_ANIMALS.length);
  // Pick among the other animals, so both teams always differ.
  const second = (first + 1 + _randomIndex(_ANIMALS.length - 1)) % _ANIMALS.length;
  const toName = (animal: Animal) => {
    const adjective = _ADJECTIVES[_randomIndex(_ADJECTIVES.length)];
    return `${animal.name} ${animal.feminine ? adjective.feminine : adjective.masculine}`;
  };
  return [toName(_ANIMALS[first]), toName(_ANIMALS[second])];
};
