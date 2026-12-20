import History from './Arts/History.js';
import Geography from './Arts/Geography.js';
import PoliticalScience from './Arts/PoliticalScience.js';
import Hindi from './Arts/Hindi.js';
import English from './Arts/English.js';
import Economics from './Arts/Economics.js';
import Sociology from './Arts/Sociology.js';
import Mathematics from './Science/Mathematics.js';
import Physics from './Science/Physics.js';
import Chemistry from './Science/Chemistry.js';
import BusinessStudies from './Commerce/BusinessStudies.js';
import shuffleOptions from './shuffleOptions.js';
import Entrepreneurship from './Commerce/Entrepreneurship.js';
import Accountancy from './Commerce/Accountancy.js';
const Mock12Questions = {
  science: {
    physics: shuffleOptions(Physics),
    chemistry: shuffleOptions(Chemistry),
    mathematics: shuffleOptions(Mathematics),
    biology: [],
    english: [],
    hindi: [],
  },

  arts: {
    history: shuffleOptions(History),
    geography: shuffleOptions(Geography),
    'political-science': shuffleOptions(PoliticalScience),
    economics: shuffleOptions(Economics),
    sociology: shuffleOptions(Sociology),
    english: shuffleOptions(English),
    hindi: shuffleOptions(Hindi),
  },

  commerce: {
    accountancy: shuffleOptions(Accountancy),
    'business-studies': shuffleOptions(BusinessStudies),
    economics: shuffleOptions(Economics),
    entrepreneurship: shuffleOptions(Entrepreneurship),
    english: shuffleOptions(English),
    hindi: shuffleOptions(Hindi),
  },

  languages: {
    english: shuffleOptions(English),
    hindi: shuffleOptions(Hindi),
    urdu: [],
    sanskrit: [],
    maithili: [],
    bhojpuri: [],
    magahi: [],
    bangla: [],
    arabic: [],
    persian: [],
    pali: [],
    prakrit: [],
  },

  optional: {
    'home-science': [],
    mathematics: [],
    psychology: [],
    philosophy: [],
    music: [],
    'computer-science': [],
    agriculture: [],
    'multimedia-and-web-technology': [],
    'yoga-and-physical-education': [],
    'it-and-ites': [],
    retail: [],
    tourism: [],
    security: [],
    automobile: [],
    electronics: [],
  },
};

export default Mock12Questions;
