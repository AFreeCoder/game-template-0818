import type { ContentConfig } from './content-types';

export const homepageContent: ContentConfig = {
  hero: {
    logoAlt: "Wordly - Free Online Word Game",
    languageCode: "EN",
    gameBoardDescription: "Interactive Wordle game grid with 6 rows and 5 columns for guessing words",
    keyboardDescription: "Virtual keyboard for entering letters in the word guessing game"
  },



  popularGames: {
    title: "Play Other Games",
    games: [
      { name: "Word Blast", icon: "💥", description: "Drag the blocks and blast the words!", slug: "word-blast" },
      { name: "Squares Game", icon: "⬜", description: "Find words in a 4x4 grid.", slug: "squares-game" },
      { name: "Combinations", icon: "🔤", description: "Combine letters and create words", slug: "combinations" },
      { name: "Spelling Bee", icon: "🐝", description: "Make words with 7 letters", slug: "spelling-bee" },
      { name: "Strands Game", icon: "🧩", description: "Solve a 6x8 letter grid", slug: "strands-game" },
      { name: "Connections", icon: "🔗", description: "Group words by topic", slug: "connections" },
      { name: "Phrazle", icon: "💭", description: "Guess the Phrase", slug: "phrazle" },
      { name: "Dordle", icon: "2️⃣", description: "Solve 2 Wordles at once", slug: "dordle" },
      { name: "Quordle", icon: "4️⃣", description: "Solve 4 Wordles simultaneously", slug: "quordle" },
      { name: "Octordle", icon: "8️⃣", description: "Challenge with 8 words at once", slug: "octordle" },
      { name: "Semantle", icon: "🧠", description: "Guess words by semantic similarity", slug: "semantle" },
      { name: "Absurdle", icon: "🎭", description: "The adversarial word game", slug: "absurdle" }
    ]
  },

  gameDesc: {
    title: "The rules are very simple:",
    description: "You have to guess the hidden word (from 4 to 11 letters) in 6 tries. To get started, just type any word on the first line. If the letter is guessed correctly and is in the correct place, it will be highlighted in green, if the letter is in the word, but in the wrong place - in yellow, and if the letter is not in the word, it will remain gray. Can you guess the hidden word in 6 tries? This addictive word puzzle game combines strategy, vocabulary skills, and logical thinking. Each guess provides valuable clues to help you narrow down the possibilities. Whether you're a word game beginner or an expert, Wordly offers the perfect challenge to test your linguistic abilities while having fun.",
    highlightTerms: ["green", "yellow", "gray", "6 tries", "hidden word", "strategy", "vocabulary skills", "logical thinking"]
  },

  variants: {
    title: "Play Wordle with Various Number of Letters",
    subtitle: "Choose a word puzzle with the length of the hidden word from 4 to 11 letters.",
    items: [
      { name: "4 Letter Words", icon: "4️⃣", description: "Quick games with shorter words", slug: "wordle-4" },
      { name: "5 Letter Words", icon: "5️⃣", description: "Classic Wordle experience", slug: "wordle-5" },
      { name: "6 Letter Words", icon: "6️⃣", description: "More challenging puzzles", slug: "wordle-6" },
      { name: "7 Letter Words", icon: "7️⃣", description: "Advanced word challenges", slug: "wordle-7" },
      { name: "8 Letter Words", icon: "8️⃣", description: "Expert level difficulty", slug: "wordle-8" },
      { name: "9 Letter Words", icon: "9️⃣", description: "Master level puzzles", slug: "wordle-9" },
      { name: "🔟 Letter Words", icon: "🔟", description: "Ultimate word challenge", slug: "wordle-10" },
      { name: "11 Letter Words", icon: "🔢", description: "Maximum difficulty level", slug: "wordle-11" }
    ]
  },

  languages: {
    title: "Play Wordle in Different Languages",
    subtitle: "Guess the hidden words in different languages! It will be helpful for learning new words and improving foreign language skills.",
    items: [
      { name: "English (US)", flag: "🇺🇸", code: "en-US", url: "/games/wordle-en" },
      { name: "English (UK)", flag: "🇬🇧", code: "en-GB", url: "/games/wordle-uk" },
      { name: "Español", flag: "🇪🇸", code: "es", url: "/games/wordle-es" },
      { name: "Français", flag: "🇫🇷", code: "fr", url: "/games/wordle-fr" },
      { name: "Deutsch", flag: "🇩🇪", code: "de", url: "/games/wordle-de" },
      { name: "Português", flag: "🇵🇹", code: "pt", url: "/games/wordle-pt" },
      { name: "Italiano", flag: "🇮🇹", code: "it", url: "/games/wordle-it" },
      { name: "Русский", flag: "🇷🇺", code: "ru", url: "/games/wordle-ru" }
    ]
  },

  tools: {
    title: "Wordle Tools & Resources",
    items: [
      {
        title: "Wordle Solver",
        description: "This Wordle Solver will help you find the hidden word if you get stuck. Enter a set of correct, valid and wrong letters and find out all possible answers.",
        icon: "🧩",
        buttonText: "Find the Answer",
        url: "/tools/solver"
      },
      {
        title: "Wordly Generator",
        description: "Generate your own Wordly puzzle with any word from 4 to 11 letters and challenge your friends! Can your friend guess the hidden word in 6 tries?",
        icon: "⚙️",
        buttonText: "Create Puzzle",
        url: "/tools/generator"
      },
      {
        title: "Wordly for Kids",
        description: "This edition of the Wordly for kids contains a dictionary of words for children up to 8th grade and has a word length starting from 3 letters.",
        icon: "👶",
        buttonText: "Play Wordly for Kids",
        url: "/games/kids"
      },
      {
        title: "398 Wordle Spinoffs",
        description: "Play different games like Wordle. Explore the most extensive list of Wordle spinoffs, which currently includes 398 games.",
        icon: "🎮",
        buttonText: "Explore Games",
        url: "/games/spinoffs"
      }
    ]
  },

  howToPlay: {
    title: "How to play",
    description: "You have to guess the hidden word in 6 tries and the color of the letters changes to show how close you are. To start the game, just enter any word, for example:",
    exampleWord: ["T", "A", "B", "L", "E"],
    examples: [
      { letter: "T", status: "absent", description: "T, B aren't in the target word at all." },
      { letter: "A", status: "present", description: "A, L is in the word but in the wrong spot." },
      { letter: "B", status: "absent", description: "T, B aren't in the target word at all." },
      { letter: "L", status: "present", description: "A, L is in the word but in the wrong spot." },
      { letter: "E", status: "correct", description: "E is in the word and in the correct spot." }
    ],
    colorExplanations: [
      { type: "absent", description: "The letter isn't in the target word at all." },
      { type: "present", description: "The letter is in the word but in the wrong spot." },
      { type: "correct", description: "The letter is in the word and in the correct spot." }
    ]
  },

  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "What are the rules of the Wordly game?",
        answer: "The main goal of the game is to guess the hidden word in 6 tries. In each line, you need to enter any word from 4 to 11 letters to find out what letters are in the target word. Depending on which word you entered, the letters will be highlighted in three colors."
      },
      {
        question: "What is the best word to start the game?",
        answer: "At the beginning of the game, try to use a word without repeating letters and with as many vowels as possible, such as the word \"RADIO\". However, mathematician Grant Sanderson found that the best starting word is \"CRANE\" or \"SLOTH\", which includes frequently used letters."
      },
      {
        question: "What dictionary are you using?",
        answer: "In American English, we use a dictionary from the Letterpress word list that includes a list of ~275,000 words. This dictionary is constantly updated with new words based on real feedback from people."
      },
      {
        question: "Why did I get a \"Word not found\" message?",
        answer: "This alert message means that the given word was not found in our word bank. Try another word, or if you think the word is correct, let us know."
      },
      {
        question: "How to change the entered letter?",
        answer: "If you want to change an incorrectly entered letter, just press the \"Backspace\" button, but remember that you cannot change the entered word."
      },
      {
        question: "Can I download the Wordly game?",
        answer: "Of course, our game is available for free on AppStore and Google Play."
      },
      {
        question: "Can I guess a word to challenge my friends?",
        answer: "Certainly! Just click on the icon (W+) in the top left corner, then guess any word from 4 to 11 letters (without spaces, hyphens, apostrophes) and click the \"Copy Link\" button."
      },
      {
        question: "Can I play in different languages?",
        answer: "We have developed many versions of the Wordly Game for different languages and dictionaries. Now you can play in American English, UK English, Spanish, French, German, Portuguese, Italian, Dutch, Russian, Polish, Swedish, Irish, Czech, Greek, Turkish, Indonesian, and Filipino."
      },
      {
        question: "The game seems easy to me. Can I make it harder?",
        answer: "You can make the game harder by turning on \"Hard Mode\" in the settings. Then any revealed hints must be used in subsequent guesses."
      },
      {
        question: "Can kids play Wordly?",
        answer: "Wordly is suitable for all ages. This game will be especially useful for children to develop memory and logical thinking skills. We have developed a special edition for kids with a dictionary for children up to 8th grade."
      },
      {
        question: "The hidden word was incorrect. Can you fix this?",
        answer: "If you think that the hidden word is wrong or incorrect, let us know. We will definitely fix this as soon as possible."
      }
    ]
  },

  vote: {
    title: "Rate Wordly:",
    ratingValue: 4.7,
    maxRating: 5,
    totalVotes: 20148,
    submitButtonText: "Submit Rating",
    reviewButtonText: "View Reviews",
    ratingLabels: ["Awful", "Poor", "Average", "Good", "Excellent"]
  },

  social: {
    title: "📱 Share",
    platforms: [
      { name: "Twitter", buttonText: "Twitter", color: "bg-blue-500" },
      { name: "Facebook", buttonText: "Facebook", color: "bg-blue-600" }
    ]
  },

  footer: {
    feedbackEmail: "feedback@wordly.org"
  }
};
