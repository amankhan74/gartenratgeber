const plants = {
  dipladenia: {
    name: 'Dipladenia',
    title: 'Dipladenia pflegen',
    url: '/dipladenia-pflegen',
    keywords: 'Mandevilla Balkon Kübel Sorten Gefäße Blüten Stecklinge Katze Katzen Hunde Blattverlust verliert Blätter winterhart Keller Wohnung Sundaville',
    topics: {
      winter: ['Überwintern', 'ueberwintern', 'Stellen Sie die Dipladenia vor dem ersten Frost hell und frostfrei. Gießen Sie im Winter sparsamer.'],
      water: ['Gießen', 'giessen', 'Gießen Sie, sobald die obere Erdschicht leicht trocken ist. Lassen Sie überschüssiges Wasser ablaufen und leeren Sie den Untersetzer.'],
      feed: ['Düngen', 'duengen', 'Verwenden Sie während des Wachstums und der Blüte einen Dünger für Blühpflanzen. Dosieren Sie ihn nach Herstellerangabe.'],
      place: ['Standort', 'standort', 'Wählen Sie einen hellen, warmen Platz. Schützen Sie die Pflanze vor starkem Wind und anhaltendem Regen.'],
      cut: ['Schneiden', 'sommerpflege', 'Kürzen Sie zu lange oder beschädigte Triebe vorsichtig. Richten Sie neue Triebe rankender Sorten an der Kletterhilfe aus.'],
      varieties: ['Sorten und Farben', 'vergleich', 'Wählen Sie kompakte Sorten für den Balkonkasten und rankende Sorten für das Spalier.'],
      pests: ['Krankheiten und Schädlinge', 'vergleich', 'Prüfen Sie Blattunterseiten und Triebspitzen auf Gespinste, klebrige Beläge und kleine Tiere.'],
      leaves: ['Gelbe Blätter', 'check', 'Prüfen Sie die Erde, den Standort und die Blattunterseiten.'],
      propagate: ['Vermehren', 'anleitung', 'Wählen Sie gesunde Triebstecklinge und halten Sie die Anzuchterde leicht feucht.'],
      bloom: ['Blüht nicht', 'licht', 'Prüfen Sie Licht, Wasser, Düngung und Rückschnitt.'],
      toxicity: ['Giftig', 'katzen', 'Vermeiden Sie den Kontakt mit dem Milchsaft und halten Sie die Pflanze von Kindern und Haustieren fern.']
    }
  },
  eukalyptus: {
    name: 'Eukalyptus',
    title: 'Eukalyptus überwintern',
    url: '/eukalyptus-ueberwintern',
    keywords: 'Eucalyptus Frost Beet Kübel Topf drinnen Winterquartier',
    topics: {
      winter: ['Überwintern', 'kuebel', 'Schützen Sie den Kübel vor längerem Frost. Bringen Sie ihn bei Bedarf vorübergehend an einen hellen, frostfreien Platz.'],
      water: ['Gießen', 'kuebel', 'Prüfen Sie die Erde an frostfreien Tagen. Gießen Sie bei Bedarf und lassen Sie das überschüssige Wasser ablaufen.'],
      place: ['Standort im Winter', 'drinnen', 'Wählen Sie drinnen einen hellen, kühlen Standort. Gießen Sie so, dass der Ballen weder austrocknet noch im Wasser steht.'],
      frost: ['Winterhärte', 'winterhart', 'Prüfen Sie die Sorte auf dem Etikett. Ein Kübel kühlt schneller aus als ein gut eingewachsener Wurzelballen im Beet.']
    }
  },
  ritterstern: {
    name: 'Ritterstern (Amaryllis)',
    title: 'Ritterstern (Amaryllis): Pflege und neue Blüten',
    url: '/ritterstern-pflege',
    keywords: 'Hippeastrum Zwiebel Zimmerpflanze Weihnachtszeit Weihnachten verblüht Pflege pflegen Ruhezeit Blüte Blüten Winter Sommer Wachs',
    topics: {
      place: ['Standort', 'standort', 'Hell und frostfrei aufstellen. Während der Blüte verlängert ein kühlerer Platz oft die Blütezeit.'],
      water: ['Gießen', 'giessen', 'Gießen Sie bei leicht trockener Erdoberfläche und lassen Sie überschüssiges Wasser ablaufen.'],
      feed: ['Düngen', 'giessen', 'Düngen Sie während des Blattwachstums nach Herstellerangabe. In der Ruhephase nicht düngen.'],
      care: ['Nach der Blüte', 'jahreslauf', 'Verwelkte Blüten entfernen und grüne Blätter für die nächste Blüte erhalten.'],
      rest: ['Ruhezeit', 'jahreslauf', 'Im Herbst das Gießen reduzieren, Düngen einstellen und die Zwiebel ungefähr acht Wochen kühl und frostfrei ruhen lassen.'],
      holiday: ['Weihnachten', 'weihnachten', 'Eine ausgeruhte Zwiebel etwa sechs bis acht Wochen vor der gewünschten Blüte eintopfen.'],
      bloom: ['Blüht nicht', 'probleme', 'Prüfen Sie die Reserven der Zwiebel, das Licht im Sommer und die Ruhezeit im Herbst.']
    }
  }
};

const topicRoutes = { 'Sorten und Farben': '/dipladenia-sorten', 'Krankheiten und Schädlinge': '/dipladenia-krankheiten-schaedlinge', 'Überwintern': '/dipladenia-ueberwintern', 'Schneiden': '/dipladenia-schneiden', 'Gelbe Blätter': '/dipladenia-gelbe-blaetter', 'Vermehren': '/dipladenia-vermehren', 'Blüht nicht': '/dipladenia-blueht-nicht', 'Giftig': '/dipladenia-giftig' };

const search = document.querySelector('#plant-search');
const results = document.querySelector('#search-results');
const searchStatus = document.querySelector('#search-status');
const normalize = (text) => text.toLowerCase().replaceAll('ß', 'ss')
  .replaceAll('ae', 'a').replaceAll('oe', 'o').replaceAll('ue', 'u')
  .normalize('NFD').replace(/\p{M}/gu, '');

search.closest('.search-ui').hidden = false;
search.addEventListener('input', () => {
  const query = normalize(search.value.trim())
    .replace(/\b(?:arten|wuchsformen|hangend|aufrecht|blutenfarben)\b/g, 'sorten')
    .replace(/\b(?:blattlause|lause|spinnmilben|wolllause|schildlause|blattflecken|braune flecken|pilzbefall)\b/g, 'schadlinge');
  results.replaceChildren();
  results.hidden = true;
  searchStatus.textContent = '';
  if (!query) return;

  const words = query.split(/\s+/);
  const matches = Object.values(plants).filter((plant) => {
    const topics = Object.values(plant.topics).map(([label]) => label);
    const index = normalize([plant.title, plant.keywords, ...topics].join(' '));
    return words.every((word) => index.includes(word));
  });
  if (!matches.length) {
    searchStatus.textContent = 'Kein Treffer. Versuchen Sie Dipladenia, Eukalyptus oder Amaryllis.';
    return;
  }
  for (const plant of matches) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    const matchingTopic = Object.values(plant.topics).find(([label]) => words.some(word => word !== 'und' && normalize(label).split(/\s+/).includes(word)));
    link.href = plant.name === 'Dipladenia' && topicRoutes[matchingTopic?.[0]] ? topicRoutes[matchingTopic[0]] : matchingTopic ? plant.url + '#' + matchingTopic[1] : plant.url;
    link.textContent = plant.name === 'Dipladenia' && topicRoutes[matchingTopic?.[0]] ? 'Dipladenia: ' + matchingTopic[0] : plant.title;
    item.append(link);
    results.append(item);
  }
  results.hidden = false;
  searchStatus.textContent = matches.length === 1 ? '1 Ratgeber gefunden' : matches.length + ' Ratgeber gefunden';
});

const plantSelect = document.querySelector('#finder-plant');
const topicSelect = document.querySelector('#finder-topic');
const answer = document.querySelector('#finder-answer');
const articleLink = document.querySelector('#finder-link');

function showAnswer() {
  const plant = plants[plantSelect.value];
  const [label, section, text] = plant.topics[topicSelect.value];
  answer.textContent = text;
  articleLink.href = plantSelect.value === 'dipladenia' && topicRoutes[label] ? topicRoutes[label] : plant.url + '#' + section;
  articleLink.textContent = 'Zum ' + plant.name + '-Ratgeber';
}

function updateTopics() {
  const previous = topicSelect.value;
  const topics = plants[plantSelect.value].topics;
  topicSelect.replaceChildren(...Object.entries(topics).map(([key, [label]]) => new Option(label, key)));
  if (Object.hasOwn(topics, previous)) topicSelect.value = previous;
  showAnswer();
}

plantSelect.addEventListener('change', updateTopics);
topicSelect.addEventListener('change', showAnswer);
updateTopics();
plantSelect.closest('.finder-controls').hidden = false;

const seasons = [
  ['Im Frühling', 'Gewöhnen Sie Ihre Dipladenia schrittweise an helleres Licht. Stellen Sie sie erst bei stabil milden Nächten ohne Frostgefahr wieder ins Freie.', '/dipladenia-ueberwintern'],
  ['Im Sommer', 'An warmen Tagen braucht die Dipladenia mehr Wasser. Prüfen Sie vor dem Gießen, ob die obere Erdschicht leicht angetrocknet ist.', '/dipladenia-pflegen#giessen'],
  ['Im Herbst', 'Bringen Sie Ihre Dipladenia vor dem ersten Frost an einen hellen und frostfreien Platz.', '/dipladenia-ueberwintern'],
  ['Im Winter', 'Kontrollieren Sie die Erde im Eukalyptuskübel an frostfreien Tagen. Gießen Sie bei Bedarf und lassen Sie überschüssiges Wasser ablaufen.', '/eukalyptus-ueberwintern#kuebel']
];
const month = Number(new Intl.DateTimeFormat('de-DE', { month: 'numeric', timeZone: 'Europe/Berlin' }).format(new Date()));
const [season, tip, seasonalUrl] = seasons[Math.floor((month + 9) % 12 / 3)];
document.querySelector('#season-title').textContent = season;
document.querySelector('#season-tip').textContent = tip;
const seasonLink = document.querySelector('#season-link');
seasonLink.href = seasonalUrl;
seasonLink.textContent = 'Pflegetipp nachlesen';
