import type { GamePageContent } from './content-types';

// 通用游戏页面内容配置
export const defaultGameContent: GamePageContent = {
  hero: {
    logoAlt: "Wordly Game",
    languageCode: "EN", 
    gameBoardDescription: "Interactive word guessing game with 6 attempts",
    keyboardDescription: "Virtual keyboard for letter input",
  },

  gameDesc: {
    title: "Game Rules",
    description: "Guess the hidden word in 6 tries. Each guess must be a valid word. After each guess, the color of the tiles will change to show how close your guess was to the word.",
    highlightTerms: ["6 tries", "valid word", "color", "tiles"],
    gameSpecificRules: [
      "Enter words using the virtual keyboard or your device keyboard",
      "Press Enter to submit your guess",
      "Use the color clues to guide your next guess",
      "Green means correct letter in correct position",
      "Yellow means correct letter in wrong position", 
      "Gray means letter is not in the word"
    ]
  },

  faq: {
    title: "Game FAQ",
    items: [
      {
        question: "How do I play this word game?",
        answer: "This is a word guessing game where you have 6 attempts to guess the hidden word. After each guess, the letters will change color to show how close you are to the word."
      },
      {
        question: "What do the colors mean?",
        answer: "Green means the letter is in the word and in the correct position. Yellow means the letter is in the word but in the wrong position. Gray means the letter is not in the word at all."
      },
      {
        question: "Can I play multiple times?",
        answer: "Yes! You can play as many times as you want. Each game generates a new random word for you to guess."
      },
      {
        question: "Is this game free?",
        answer: "Yes, this word game is completely free to play. No registration or download required."
      },
      {
        question: "Can I play on mobile?",
        answer: "Absolutely! The game works perfectly on mobile devices, tablets, and desktop computers."
      },
      {
        question: "What happens if I can't guess the word?",
        answer: "If you don't guess the word in 6 tries, the correct answer will be revealed. You can then start a new game immediately."
      },
      {
        question: "Are there hints available?",
        answer: "The color-coded feedback after each guess is your hint system. Use the green and yellow letters to guide your strategy."
      },
      {
        question: "Can I share my results?",
        answer: "Yes! After completing a game, you can share your results with friends using the share button."
      }
    ]
  },

  variants: {
    title: "Try Other Word Lengths",
    subtitle: "Challenge yourself with different word lengths from 4 to 11 letters.",
    items: [
      { number: 4, label: "4 Letters", slug: "wordle-4" },
      { number: 5, label: "5 Letters", slug: "wordle-5" },
      { number: 6, label: "6 Letters", slug: "wordle-6" },
      { number: 7, label: "7 Letters", slug: "wordle-7" },
      { number: 8, label: "8 Letters", slug: "wordle-8" },
      { number: 9, label: "9 Letters", slug: "wordle-9" },
      { number: 10, label: "10 Letters", slug: "wordle-10" },
      { number: 11, label: "11 Letters", slug: "wordle-11" }
    ]
  },

  howToPlay: {
    title: "How to Play",
    description: "Learn the basics of this word guessing game with our step-by-step guide.",
    exampleWord: ["S", "T", "A", "R", "T"],
    examples: [
      { letter: "S", status: "correct", description: "S is in the word and in the correct position." },
      { letter: "T", status: "present", description: "T is in the word but in the wrong position." },
      { letter: "A", status: "absent", description: "A is not in the target word." },
      { letter: "R", status: "present", description: "R is in the word but in the wrong position." },
      { letter: "T", status: "absent", description: "This T is not in the target word." }
    ],
    colorExplanations: [
      { type: "correct", description: "Letter is in the word and in the correct position." },
      { type: "present", description: "Letter is in the word but in the wrong position." },
      { type: "absent", description: "Letter is not in the target word." }
    ]
  },

  vote: {
    title: "Rate This Game:",
    ratingValue: 4.5,
    maxRating: 5,
    totalVotes: 8342,
    submitButtonText: "Submit Rating",
    reviewButtonText: "View Reviews", 
    ratingLabels: ["Poor", "Fair", "Good", "Great", "Excellent"]
  },

  social: {
    title: "Share Your Score",
    platforms: [
      { name: "Twitter", buttonText: "Share on Twitter", color: "bg-blue-500" },
      { name: "Facebook", buttonText: "Share on Facebook", color: "bg-blue-600" }
    ]
  }
};

// 特定游戏的内容配置
export const gameSpecificContent: Record<string, Partial<GamePageContent>> = {
  "wordle": {
    hero: {
      gameTitle: "Wordle",
      customDescription: "The original 5-letter word guessing game that started it all."
    },
    gameDesc: {
      title: "Classic Wordle Rules",
      description: "Guess the 5-letter word in 6 tries. This is the original Wordle experience that became a worldwide phenomenon.",
    }
  },

  "wordle-4": {
    hero: {
      gameTitle: "4-Letter Wordle",
      customDescription: "A quicker challenge with 4-letter words."
    },
    gameDesc: {
      title: "4-Letter Word Challenge",
      description: "Guess the 4-letter word in 6 tries. Shorter words, but still challenging!",
    }
  },

  "wordle-6": {
    hero: {
      gameTitle: "6-Letter Wordle", 
      customDescription: "More challenging with 6-letter words."
    },
    gameDesc: {
      title: "6-Letter Word Challenge",
      description: "Guess the 6-letter word in 6 tries. More letters mean more possibilities!",
    }
  },

  "word-blast": {
    hero: {
      gameTitle: "Word Blast",
      customDescription: "Drag blocks and blast words in this explosive word game!"
    },
    gameDesc: {
      title: "Word Blast Rules",
      description: "Drag letter blocks to form words and blast them for points. The longer the word, the higher the score!",
      gameSpecificRules: [
        "Drag letter blocks to form words",
        "Words must be at least 3 letters long",
        "Longer words give more points",
        "Clear the board to advance levels",
        "Use special blocks for bonus points"
      ]
    }
  },

  "spelling-bee": {
    hero: {
      gameTitle: "Spelling Bee",
      customDescription: "Make words using 7 letters with one required center letter."
    },
    gameDesc: {
      title: "Spelling Bee Rules", 
      description: "Create words using the 7 given letters. Every word must include the center letter.",
      gameSpecificRules: [
        "Use the 7 letters provided to make words",
        "Every word must contain the center letter",
        "Words must be at least 4 letters long",
        "Find the pangram (uses all 7 letters)",
        "Earn points for each valid word"
      ]
    }
  },

  "connections": {
    hero: {
      gameTitle: "Connections",
      customDescription: "Group 16 words into 4 categories of 4 words each."
    },
    gameDesc: {
      title: "Connections Rules",
      description: "Find groups of four words that share something in common. Be careful - there are red herrings!",
      gameSpecificRules: [
        "Find 4 groups of 4 related words",
        "Each group has a common theme",
        "You have 4 mistakes before game over",
        "Categories have different difficulty levels",
        "Think outside the box for connections"
      ]
    }
  },

  "dordle": {
    hero: {
      gameTitle: "Dordle",
      customDescription: "Solve two Wordle puzzles simultaneously!"
    },
    gameDesc: {
      title: "Dordle Rules",
      description: "Guess two 5-letter words at the same time. Each guess applies to both boards.",
      gameSpecificRules: [
        "Solve two word puzzles simultaneously",
        "You have 7 guesses for both words",
        "Each guess counts for both puzzles",
        "Use the feedback from both boards",
        "Strategy is key to solving both words"
      ]
    }
  }
};

// 获取游戏特定内容的函数
export function getGameContent(gameSlug: string): GamePageContent {
  const specific = gameSpecificContent[gameSlug] || {};
  
  // 深度合并配置
  return {
    hero: { ...defaultGameContent.hero, ...specific.hero },
    gameDesc: { ...defaultGameContent.gameDesc, ...specific.gameDesc },
    faq: specific.faq || defaultGameContent.faq,
    variants: specific.variants || defaultGameContent.variants,
    howToPlay: specific.howToPlay || defaultGameContent.howToPlay,
    vote: { ...defaultGameContent.vote, ...specific.vote },
    social: { ...defaultGameContent.social, ...specific.social }
  };
}
