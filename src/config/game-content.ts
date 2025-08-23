import type { GamePageContent, HeroContent, GameDescContent, HowToPlayContent, VoteContent, SocialContent } from './content-types';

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
    description: "Guess the hidden word in 6 tries. Each guess must be a valid word. After each guess, the color of the tiles will change to show how close your guess was to the word. This engaging word puzzle challenges your vocabulary, pattern recognition, and deductive reasoning skills. Perfect for daily brain training, the game offers varying difficulty levels with different word lengths from 4 to 11 letters. Whether you're looking for a quick mental workout or a strategic challenge, this word game provides endless entertainment while improving your linguistic abilities and cognitive skills.",
    highlightTerms: ["6 tries", "valid word", "color", "tiles", "vocabulary", "pattern recognition", "deductive reasoning", "brain training", "word lengths"],
    gameSpecificRules: [
      "Enter words using the virtual keyboard or your device keyboard",
      "Press Enter to submit your guess",
      "Use the color clues to guide your next guess",
      "Green means correct letter in correct position",
      "Yellow means correct letter in wrong position", 
      "Gray means letter is not in the word"
    ]
  },

  popularGames: {
    title: "Play Other Games",
    games: [
      { name: 'Word Blast', icon: '💥', description: 'Drag the blocks and blast the words!', slug: 'word-blast' },
      { name: 'Squares Game', icon: '⬜', description: 'Find words in a 4x4 grid.', slug: 'squares-game' },
      { name: 'Combinations', icon: '🔤', description: 'Combine letters and create words', slug: 'combinations' },
      { name: 'Spelling Bee', icon: '🐝', description: 'Make words with 7 letters', slug: 'spelling-bee' },
      { name: 'Strands Game', icon: '🧩', description: 'Solve a 6x8 letter grid', slug: 'strands-game' },
      { name: 'Connections', icon: '🔗', description: 'Group words by topic', slug: 'connections' },
      { name: 'Phrazle', icon: '💭', description: 'Guess the Phrase', slug: 'phrazle' },
      { name: 'Dordle', icon: '2️⃣', description: 'Solve 2 Wordles at once', slug: 'dordle' },
      { name: 'Quordle', icon: '4️⃣', description: 'Solve 4 Wordles simultaneously', slug: 'quordle' },
      { name: 'Octordle', icon: '8️⃣', description: 'Challenge with 8 words at once', slug: 'octordle' },
      { name: 'Semantle', icon: '🧠', description: 'Guess words by semantic similarity', slug: 'semantle' },
      { name: 'Absurdle', icon: '🎭', description: 'The adversarial word game', slug: 'absurdle' }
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
  },

  variants: {
    title: "Try Different Word Lengths",
    subtitle: "Challenge yourself with words of different lengths.",
    items: [
      { name: '4 Letter Words', icon: '4️⃣', description: 'Quick games with shorter words', slug: 'wordle-4' },
      { name: '5 Letter Words', icon: '5️⃣', description: 'Classic Wordle experience', slug: 'wordle-5' },
      { name: '6 Letter Words', icon: '6️⃣', description: 'More challenging puzzles', slug: 'wordle-6' },
      { name: '7 Letter Words', icon: '7️⃣', description: 'Advanced word challenges', slug: 'wordle-7' },
      { name: '8 Letter Words', icon: '8️⃣', description: 'Expert level difficulty', slug: 'wordle-8' }
    ]
  }
};

// 特定游戏的内容配置
type GameSpecificConfig = {
  hero?: Partial<HeroContent>;
  gameDesc?: Partial<GameDescContent>;
  popularGames?: Partial<GamePageContent['popularGames']>;
  faq?: Partial<GamePageContent['faq']>;
  variants?: Partial<GamePageContent['variants']>;
  howToPlay?: Partial<HowToPlayContent>;
  vote?: Partial<VoteContent>;
  social?: Partial<SocialContent>;
};

export const gameSpecificContent: Record<string, GameSpecificConfig> = {
  "wordle": {
    hero: {
      gameTitle: "Wordle",
      customDescription: "The original 5-letter word guessing game that started it all."
    },
    gameDesc: {
      title: "Classic Wordle Rules",
      description: "Guess the 5-letter word in 6 tries. This is the original Wordle experience that became a worldwide phenomenon. Each guess must be a valid 5-letter word, and the color feedback will guide you toward the solution. Perfect for daily brain training and vocabulary expansion.",
      highlightTerms: ["5-letter word", "6 tries", "original", "worldwide phenomenon", "color feedback", "brain training"],
      gameSpecificRules: [
        "Enter exactly 5 letters per guess",
        "All guesses must be valid English words",
        "Green letters are in the correct position",
        "Yellow letters are in the word but wrong position",
        "Gray letters are not in the word",
        "Use strategy to eliminate possibilities"
      ]
    },
    faq: {
      title: "Wordle FAQ",
      items: [
        {
          question: "How many letters are in the word?",
          answer: "Every Wordle answer is exactly 5 letters long. This is the classic format that made the game famous."
        },
        {
          question: "How many guesses do I get?",
          answer: "You have 6 attempts to guess the correct 5-letter word. Use the color clues wisely!"
        },
        {
          question: "Are proper nouns allowed?",
          answer: "No, Wordle only uses common English words. No proper nouns, abbreviations, or plurals ending in 's'."
        },
        {
          question: "What if I can't think of a word?",
          answer: "Try starting with common letters like ADIEU or RAISE to reveal vowels and frequent consonants."
        },
        {
          question: "Can I play previous puzzles?",
          answer: "Yes! You can play any date's puzzle by selecting it from our archive."
        }
      ]
    },
    howToPlay: {
      title: "How to Play Wordle",
      description: "Master the classic 5-letter word puzzle that captivated millions worldwide.",
      exampleWord: ["A", "D", "I", "E", "U"],
      examples: [
        { letter: "A", status: "correct", description: "A is in the word and in the correct position." },
        { letter: "D", status: "present", description: "D is in the word but in the wrong position." },
        { letter: "I", status: "absent", description: "I is not in the target word." },
        { letter: "E", status: "present", description: "E is in the word but in the wrong position." },
        { letter: "U", status: "absent", description: "U is not in the target word." }
      ],
      colorExplanations: [
        { type: "correct", description: "Letter is in the word and in the correct position." },
        { type: "present", description: "Letter is in the word but in the wrong position." },
        { type: "absent", description: "Letter is not in the target word." }
      ]
    }
  },

  "wordle-4": {
    hero: {
      gameTitle: "4-Letter Wordle",
      customDescription: "A quicker challenge with 4-letter words."
    },
    gameDesc: {
      title: "4-Letter Word Challenge",
      description: "Guess the 4-letter word in 6 tries. Shorter words means faster games but still requires strategic thinking. Perfect for quick brain breaks and improving your vocabulary with common 4-letter words.",
      highlightTerms: ["4-letter word", "6 tries", "faster games", "strategic thinking", "quick brain breaks"],
      gameSpecificRules: [
        "Enter exactly 4 letters per guess",
        "All guesses must be valid English words",
        "Same color coding as classic Wordle",
        "Faster-paced gameplay",
        "Focus on common 4-letter words",
        "Great for beginners or quick games"
      ]
    },
    faq: {
      title: "4-Letter Wordle FAQ",
      items: [
        {
          question: "How is this different from regular Wordle?",
          answer: "Instead of 5-letter words, you're guessing 4-letter words. Same rules, shorter words, quicker games!"
        },
        {
          question: "Is it easier than 5-letter Wordle?",
          answer: "It can be! Fewer letters means fewer possibilities, but it also means fewer clues to work with."
        },
        {
          question: "What are good starting words?",
          answer: "Try words like TEAR, LOUD, or MINE that contain common vowels and consonants."
        },
        {
          question: "How long does a game take?",
          answer: "Most 4-letter games can be completed in 2-4 minutes, making them perfect for quick breaks."
        }
      ]
    },
    howToPlay: {
      title: "How to Play 4-Letter Wordle",
      description: "Quick and fun word puzzles with 4-letter words.",
      exampleWord: ["T", "E", "A", "R"],
      examples: [
        { letter: "T", status: "correct", description: "T is in the word and in the correct position." },
        { letter: "E", status: "present", description: "E is in the word but in the wrong position." },
        { letter: "A", status: "correct", description: "A is in the word and in the correct position." },
        { letter: "R", status: "absent", description: "R is not in the target word." }
      ],
      colorExplanations: [
        { type: "correct", description: "Letter is in the word and in the correct position." },
        { type: "present", description: "Letter is in the word but in the wrong position." },
        { type: "absent", description: "Letter is not in the target word." }
      ]
    }
  },

  "wordle-6": {
    hero: {
      gameTitle: "6-Letter Wordle", 
      customDescription: "More challenging with 6-letter words."
    },
    gameDesc: {
      title: "6-Letter Word Challenge",
      description: "Guess the 6-letter word in 6 tries. More letters mean more possibilities and greater challenge. Test your vocabulary with longer words that require advanced strategy and pattern recognition skills.",
      highlightTerms: ["6-letter word", "6 tries", "more possibilities", "greater challenge", "advanced strategy", "pattern recognition"],
      gameSpecificRules: [
        "Enter exactly 6 letters per guess",
        "All guesses must be valid English words",
        "More complex word patterns to discover",
        "Requires advanced vocabulary",
        "Strategic letter placement is crucial",
        "Perfect for experienced players"
      ]
    },
    faq: {
      title: "6-Letter Wordle FAQ",
      items: [
        {
          question: "Is this harder than regular Wordle?",
          answer: "Yes! With 6 letters, there are significantly more possible words and patterns to consider."
        },
        {
          question: "Do I still get 6 guesses?",
          answer: "Yes, you still have 6 attempts, but now you're working with 6-letter words instead of 5."
        },
        {
          question: "What are good strategies for 6-letter words?",
          answer: "Start with words containing multiple vowels like AERIES or QUEUED to reveal the vowel pattern quickly."
        },
        {
          question: "Are there common 6-letter word endings?",
          answer: "Yes! Look for patterns like -ING, -TION, -MENT, -ABLE, and -LESS when forming guesses."
        }
      ]
    },
    howToPlay: {
      title: "How to Play 6-Letter Wordle",
      description: "Challenge yourself with longer words and more complex patterns.",
      exampleWord: ["S", "T", "R", "O", "N", "G"],
      examples: [
        { letter: "S", status: "correct", description: "S is in the word and in the correct position." },
        { letter: "T", status: "present", description: "T is in the word but in the wrong position." },
        { letter: "R", status: "absent", description: "R is not in the target word." },
        { letter: "O", status: "present", description: "O is in the word but in the wrong position." },
        { letter: "N", status: "correct", description: "N is in the word and in the correct position." },
        { letter: "G", status: "absent", description: "G is not in the target word." }
      ],
      colorExplanations: [
        { type: "correct", description: "Letter is in the word and in the correct position." },
        { type: "present", description: "Letter is in the word but in the wrong position." },
        { type: "absent", description: "Letter is not in the target word." }
      ]
    }
  },

  "combinations": {
    hero: {
      gameTitle: "Combinations",
      customDescription: "Master word combinations and pattern matching in this strategic word game."
    },
    gameDesc: {
      title: "Combinations Rules",
      description: "Create and discover word combinations by identifying patterns and relationships between letters. This advanced word game challenges your ability to see connections and form multiple valid words from given letter sets.",
      highlightTerms: ["word combinations", "pattern matching", "strategic", "relationships", "connections", "multiple valid words"],
      gameSpecificRules: [
        "Find combinations of letters that form words",
        "Identify patterns between different word groups",
        "Use each letter set to create multiple words",
        "Bonus points for discovering rare combinations",
        "Time bonus for quick pattern recognition",
        "Master advanced word formation techniques"
      ]
    },
    faq: {
      title: "Combinations FAQ",
      items: [
        {
          question: "How do I play Combinations?",
          answer: "Look for patterns in the letters provided and try to form multiple words using different combinations of the available letters."
        },
        {
          question: "Can I use letters multiple times?",
          answer: "It depends on the specific puzzle. Some allow repeated use of letters, while others require each letter to be used only once."
        },
        {
          question: "What counts as a valid combination?",
          answer: "Any set of letters that forms a real English word counts as a valid combination. Longer words typically score more points."
        },
        {
          question: "Are there hints available?",
          answer: "Yes! Look for common word patterns, prefixes, and suffixes to help identify possible combinations."
        },
        {
          question: "How is scoring calculated?",
          answer: "Points are awarded based on word length, rarity, and how quickly you find combinations. Bonus points for finding all possible words."
        }
      ]
    },
    howToPlay: {
      title: "How to Play Combinations",
      description: "Learn to identify patterns and create multiple words from letter combinations.",
      exampleWord: ["C", "A", "R", "E", "S"],
      examples: [
        { letter: "C", status: "correct", description: "C can start words like CARE, CASE, CARS." },
        { letter: "A", status: "present", description: "A appears in multiple word combinations." },
        { letter: "R", status: "correct", description: "R can form RACE, CARE, SCAR." },
        { letter: "E", status: "present", description: "E appears in most combinations as CARE, CASE." },
        { letter: "S", status: "correct", description: "S can form SCAR, CASE, CARS." }
      ],
      colorExplanations: [
        { type: "correct", description: "Letter is frequently used in strong combinations." },
        { type: "present", description: "Letter appears in some word combinations." },
        { type: "absent", description: "Letter is rarely used in valid combinations." }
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
      description: "Create words using the 7 given letters, with the center letter required in every word. Challenge yourself to find the pangram - a word that uses all 7 letters. The more words you find, the higher your score!",
      highlightTerms: ["7 letters", "center letter", "pangram", "all 7 letters", "more words", "higher score"],
      gameSpecificRules: [
        "Use any of the 7 letters to make words",
        "Every word must contain the center letter",
        "Words must be at least 4 letters long",
        "Letters can be used multiple times",
        "Find the pangram for maximum points",
        "No proper nouns or offensive words"
      ]
    },
    faq: {
      title: "Spelling Bee FAQ",
      items: [
        {
          question: "What is the center letter?",
          answer: "The center letter is shown in the middle of the hive. Every valid word must contain this letter at least once."
        },
        {
          question: "What is a pangram?",
          answer: "A pangram is a word that uses all 7 letters from the puzzle. There's at least one pangram in every game."
        },
        {
          question: "Can I use letters more than once?",
          answer: "Yes! You can use any letter as many times as needed to form words."
        },
        {
          question: "What's the minimum word length?",
          answer: "Words must be at least 4 letters long. Shorter words don't count."
        },
        {
          question: "How do I get more points?",
          answer: "Longer words give more points. Finding the pangram gives a significant bonus!"
        }
      ]
    },
    howToPlay: {
      title: "How to Play Spelling Bee",
      description: "Create words using 7 letters with the center letter in every word.",
      exampleWord: ["R", "O", "U", "N", "D"],
      examples: [
        { letter: "R", status: "correct", description: "R is the center letter - required in every word." },
        { letter: "O", status: "present", description: "O can be used to form words like ROUND, DOOR." },
        { letter: "U", status: "present", description: "U helps form ROUND, TURN, BURN." },
        { letter: "N", status: "present", description: "N appears in ROUND, TORN, TURN." },
        { letter: "D", status: "present", description: "D can form ROUND, DOOR, WORD." }
      ],
      colorExplanations: [
        { type: "correct", description: "Center letter - must be used in every word." },
        { type: "present", description: "Available letter - can be used multiple times." },
        { type: "absent", description: "Not available in this puzzle." }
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
      description: "Find groups of four words that share something in common. Each puzzle has exactly 4 categories with 4 words each. Categories range from straightforward to tricky, with red herrings designed to mislead you.",
      highlightTerms: ["four words", "something in common", "4 categories", "straightforward to tricky", "red herrings"],
      gameSpecificRules: [
        "Find 4 groups of 4 related words each",
        "Each group has a specific theme or connection",
        "You have 4 mistakes before the game ends",
        "Categories have different difficulty levels",
        "Beware of red herrings and misleading connections",
        "One wrong guess uses up a mistake"
      ]
    },
    faq: {
      title: "Connections FAQ",
      items: [
        {
          question: "How many categories are there?",
          answer: "There are exactly 4 categories, each containing 4 words. You need to find all 16 connections."
        },
        {
          question: "What happens if I make a mistake?",
          answer: "You have 4 mistakes allowed. After 4 wrong guesses, the game ends and reveals all correct answers."
        },
        {
          question: "Are the categories different difficulty levels?",
          answer: "Yes! Categories are color-coded by difficulty: Yellow (easiest), Green, Blue, and Purple (hardest)."
        },
        {
          question: "What if I can't see the connection?",
          answer: "Think creatively! Connections can be synonyms, categories, wordplay, or even pop culture references."
        },
        {
          question: "Can words belong to multiple categories?",
          answer: "Each word belongs to exactly one category. Red herrings may seem to fit multiple groups."
        }
      ]
    },
    howToPlay: {
      title: "How to Play Connections",
      description: "Identify patterns and group related words into categories.",
      exampleWord: ["F", "I", "S", "H"],
      examples: [
        { letter: "F", status: "correct", description: "F might connect to FISH, FIN, FLOAT (water theme)." },
        { letter: "I", status: "present", description: "I could be part of different category connections." },
        { letter: "S", status: "present", description: "S might group with similar concept words." },
        { letter: "H", status: "absent", description: "H may not fit the suspected category pattern." }
      ],
      colorExplanations: [
        { type: "correct", description: "Strong category connection - likely correct grouping." },
        { type: "present", description: "Possible connection - needs more analysis." },
        { type: "absent", description: "Weak connection - probably not in same category." }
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
      description: "Guess two 5-letter words at the same time in 7 tries. Each guess applies to both boards simultaneously, requiring strategic thinking to solve both puzzles efficiently. Master the art of dual-word solving!",
      highlightTerms: ["two 5-letter words", "same time", "7 tries", "both boards", "strategic thinking", "dual-word solving"],
      gameSpecificRules: [
        "Solve two Wordle puzzles simultaneously",
        "You have 7 guesses for both words",
        "Each guess counts for both left and right boards",
        "Use feedback from both puzzles strategically",
        "Balance information gathering for both words",
        "Advanced strategy required for success"
      ]
    },
    faq: {
      title: "Dordle FAQ",
      items: [
        {
          question: "How is Dordle different from Wordle?",
          answer: "You're solving two 5-letter word puzzles at once! Each guess applies to both puzzles simultaneously."
        },
        {
          question: "Do I get more guesses?",
          answer: "Yes! You get 7 guesses instead of 6 to account for the increased difficulty of solving two words."
        },
        {
          question: "What's the best strategy?",
          answer: "Start with words that test common letters. Focus on one word when you're close, but don't ignore the other completely."
        },
        {
          question: "Can the two words be related?",
          answer: "No, the two words are chosen independently. Don't assume they share a theme or connection."
        },
        {
          question: "What if I solve one word early?",
          answer: "Great! You can focus more guesses on the remaining word, but remember each guess still applies to both boards."
        }
      ]
    },
    howToPlay: {
      title: "How to Play Dordle",
      description: "Master the challenge of solving two word puzzles simultaneously.",
      exampleWord: ["A", "R", "O", "S", "E"],
      examples: [
        { letter: "A", status: "correct", description: "A is correct in the left word, check right word feedback too." },
        { letter: "R", status: "present", description: "R is in the left word but wrong position. Check right word status." },
        { letter: "O", status: "absent", description: "O is not in the left word. May be different for right word." },
        { letter: "S", status: "present", description: "S is in the left word but wrong position. Monitor both boards." },
        { letter: "E", status: "correct", description: "E is correct in the left word. Check right word feedback." }
      ],
      colorExplanations: [
        { type: "correct", description: "Letter is correct in this word. Check the other word too." },
        { type: "present", description: "Letter is in this word but wrong position." },
        { type: "absent", description: "Letter is not in this word (may differ for other word)." }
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
    popularGames: specific.popularGames ? { ...defaultGameContent.popularGames, ...specific.popularGames } : defaultGameContent.popularGames,
    faq: specific.faq ? { ...defaultGameContent.faq, ...specific.faq } : defaultGameContent.faq,
    variants: specific.variants ? { ...defaultGameContent.variants, ...specific.variants } : defaultGameContent.variants,
    howToPlay: specific.howToPlay ? { ...defaultGameContent.howToPlay, ...specific.howToPlay } : defaultGameContent.howToPlay,
    vote: { ...defaultGameContent.vote, ...specific.vote },
    social: { ...defaultGameContent.social, ...specific.social }
  };
}
