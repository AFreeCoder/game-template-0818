"use client";
import React from "react";
import { homepageContent } from "@/config/homepage-content";

// 定义游戏对象类型
interface GameItem {
  name: string;
  icon: string;
  description: string;
  slug?: string;
  url?: string;
}

// 定义工具对象类型
interface ToolItem {
  title: string;
  description: string;
  icon: string;
  buttonText: string;
  url?: string;
}

// 先提供占位组件，后续迭代替换为真实实现
function Div({ className = "", children, id, ...rest }: any) {
  // 过滤掉不应该传递到DOM的属性
  const { 
    slotId, 
    size, 
    content, 
    max, 
    words, 
    min, 
    variantOnly, 
    ctaPrimary, 
    gameTitle, 
    useContent,
    visible,
    props,
    ...domProps 
  } = rest;
  
  return <div className={className} id={id} {...domProps}>{children}</div>;
}

// 定义广告尺寸类型
type AdSize = 'banner' | 'leaderboard' | 'rectangle' | 'mobile_banner' | 'large_mobile_banner' | 'responsive';

interface AdSlotProps {
  slotId: string;
  size?: AdSize;
  className?: string;
  [key: string]: any;
}

// 简化的AdSlot组件 - 仅占位符
function AdSlot({ slotId, size = "rectangle", className = "", ...props }: AdSlotProps) {
  // 广告尺寸配置
  const adSizes: Record<AdSize, { width: number | string; height: number }> = {
    banner: { width: 728, height: 90 },
    leaderboard: { width: 970, height: 250 },
    rectangle: { width: 336, height: 280 },
    mobile_banner: { width: 320, height: 100 },
    large_mobile_banner: { width: 320, height: 100 },
    responsive: { width: '100%', height: 100 },
  };

  const currentSize = adSizes[size] || adSizes.rectangle;

  return (
    <div className={`flex justify-center ${className}`}>
      <div 
        className="flex items-center justify-center bg-gray-100 border border-gray-200 rounded-lg"
        style={{ 
          width: currentSize.width,
          height: currentSize.height,
          maxWidth: size === 'responsive' ? '970px' : 'auto'
        }}
        {...props}
      >
        <div className="text-center text-gray-500 text-sm">
          <div className="text-xs mb-1">📢 Advertisement Placeholder</div>
          <div className="text-xs opacity-70">
            {slotId} - {typeof currentSize.width === 'number' ? `${currentSize.width}×${currentSize.height}` : 'Responsive'}
          </div>
        </div>
      </div>
    </div>
  );
}

export const Hero = ({ ctaPrimary, gameTitle, content, ...props }: any) => {
  const [currentRow, setCurrentRow] = React.useState(0);
  const [currentCol, setCurrentCol] = React.useState(0);
  const [gameBoard, setGameBoard] = React.useState(Array(6).fill(null).map(() => Array(5).fill('')));
  const [gameStatus, setGameStatus] = React.useState<'playing' | 'won' | 'lost'>('playing');
  
  const keyboard = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Enter', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '⌫']
  ];
  
  const handleKeyPress = (key: string) => {
    if (gameStatus !== 'playing') return;
    
    if (key === 'Enter') {
      if (currentCol === 5) {
        // 提交当前行
        setCurrentRow(currentRow + 1);
        setCurrentCol(0);
        if (currentRow === 5) {
          setGameStatus('lost');
        }
      }
    } else if (key === '⌫') {
      if (currentCol > 0) {
        const newBoard = [...gameBoard];
        newBoard[currentRow][currentCol - 1] = '';
        setGameBoard(newBoard);
        setCurrentCol(currentCol - 1);
      }
    } else if (currentCol < 5) {
      const newBoard = [...gameBoard];
      newBoard[currentRow][currentCol] = key;
      setGameBoard(newBoard);
      setCurrentCol(currentCol + 1);
    }
  };
  
  return (
    <Div id="hero" className="bg-card py-8 px-4" {...props}>
      <div className="max-w-lg mx-auto">
        {/* Logo */}
        <div className="text-center mb-6">
          <img src="/wordly-logo.svg" alt="Wordly" className="mx-auto mb-2" style={{width: '150px', height: 'auto'}} />
          <p className="text-lg text-gray-600">EN</p>
        </div>
        
        {/* 游戏网格 */}
        <div className="bg-white rounded-lg p-6 mb-6 shadow-lg">
          <div className="grid grid-rows-6 gap-2 mb-4">
            {gameBoard.map((row, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-5 gap-2">
                {row.map((cell, colIndex) => (
                  <div
                    key={colIndex}
                    className={`w-12 h-12 border-2 rounded flex items-center justify-center font-bold text-lg ${
                      cell ? 'border-gray-400 bg-white' : 'border-gray-300 bg-gray-50'
                    }`}
                  >
                    {cell}
                  </div>
                ))}
              </div>
            ))}
          </div>
          
          {gameStatus === 'playing' && (
            <p className="text-center text-gray-600 mb-4">Guess the first word!</p>
          )}
        </div>
        
        {/* 虚拟键盘 */}
        <div className="space-y-2 mb-6">
          {keyboard.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-1">
              {row.map((key) => (
                <button
                  key={key}
                  onClick={() => handleKeyPress(key)}
                  className={`${
                    key === 'Enter' || key === '⌫' ? 'px-4' : 'px-3'
                  } py-3 bg-gray-200 hover:bg-gray-300 rounded font-bold text-sm transition-colors`}
                >
                  {key}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Div>
  );
};

export const Ad = ({ slotId, size = "rectangle", className = "my-4", ...props }: any) => (
  <AdSlot slotId={slotId} size={size} className={className} {...props} />
);

export const PopularGames = ({ content, max, ...props }: any) => {
  // 如果没有传入content，使用默认配置
  const defaultGames = [
    { name: 'Word Blast', icon: '💥', description: 'Drag the blocks and blast the words!', slug: 'word-blast' },
    { name: 'Squares Game', icon: '⬜', description: 'Find words in a 4x4 grid.', slug: 'squares-game' },
    { name: 'Combinations', icon: '🔤', description: 'Combine letters and create words', slug: 'combinations' },
    { name: 'Spelling Bee', icon: '🐝', description: 'Make words with 7 letters', slug: 'spelling-bee' }
  ];
  
  const games = content?.games || defaultGames;
  const title = content?.title || "Play Other Games";
  const displayGames = games.slice(0, max || 32);

  // 处理游戏点击跳转
  const handleGameClick = (game: GameItem) => {
    if (game.url) {
      window.open(game.url, '_blank');
    } else if (game.slug) {
      window.location.href = `/games/${game.slug}`;
    }
  };

  return (
    <Div id="popular-games" className="py-16 px-4 bg-bg" {...props}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-text">{title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {displayGames.map((game: GameItem, index: number) => (
            <div
              key={index}
              onClick={() => handleGameClick(game)}
              className="bg-card rounded-xl p-6 hover:shadow-hover transition-shadow cursor-pointer border border-border"
            >
              <div className="text-4xl mb-4 text-center">{game.icon}</div>
              <h3 className="font-bold text-lg mb-2 text-center text-text">{game.name}</h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed">{game.description}</p>
              <button className="w-full mt-4 bg-brand text-brand-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
                Play
              </button>
            </div>
          ))}
        </div>
      </div>
    </Div>
  );
};

export const GameDesc = ({ words, ...props }: any) => (
  <Div className="py-16 px-4 bg-card" {...props}>
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-8 text-text">The rules are very simple:</h2>
      <div className="text-xl text-gray-700 leading-relaxed space-y-4">
        <p>
          You have to guess the hidden word <strong>(from 4 to 11 letters)</strong> in 6 tries. 
        </p>
        <p>
          To get started, just type any word on the first line. If the letter is guessed correctly and is in the correct place, it will be highlighted in <span className="bg-success text-white px-2 py-1 rounded font-bold">green</span>, if the letter is in the word, but in the wrong place - in <span className="bg-warning text-white px-2 py-1 rounded font-bold">yellow</span>, and if the letter is not in the word, it will remain <span className="bg-gray-light px-2 py-1 rounded font-bold">gray</span>.
        </p>
        <p className="text-2xl font-bold text-brand">
          Can you guess the hidden word in 6 tries?
        </p>
      </div>
    </div>
  </Div>
);

export const VariantGrid = ({ content, ...props }: any) => {
  const defaultVariants = [
    { number: 4, label: '4 Letter Words', slug: 'wordle-4', description: 'Quick games with shorter words' },
    { number: 5, label: '5 Letter Words', slug: 'wordle-5', description: 'Classic Wordle experience' },
    { number: 6, label: '6 Letter Words', slug: 'wordle-6', description: 'More challenging puzzles' },
    { number: 7, label: '7 Letter Words', slug: 'wordle-7', description: 'Advanced word challenges' },
    { number: 8, label: '8 Letter Words', slug: 'wordle-8', description: 'Expert level difficulty' },
    { number: 9, label: '9 Letter Words', slug: 'wordle-9', description: 'Master level puzzles' },
    { number: 10, label: '10 Letter Words', slug: 'wordle-10', description: 'Ultimate word challenge' },
    { number: 11, label: '11 Letter Words', slug: 'wordle-11', description: 'Maximum difficulty level' },
  ];
  
  const variants = content?.items || defaultVariants;
  const title = content?.title || "Play Wordle with Various Number of Letters";
  const subtitle = content?.subtitle || "Choose a word puzzle with the length of the hidden word from 4 to 11 letters.";

  // 处理变体点击跳转
  const handleVariantClick = (variant: any) => {
    if (variant.url) {
      window.open(variant.url, '_blank');
    } else if (variant.slug) {
      window.location.href = `/games/${variant.slug}`;
    }
  };
  
  return (
    <Div id="variant-grid" className="py-16 px-4 bg-card" {...props}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-text">
          {title}
        </h2>
        <p className="text-xl text-gray-600 text-center mb-12">
          {subtitle}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {variants.map((variant: any) => (
            <div
              key={variant.number}
              onClick={() => handleVariantClick(variant)}
              className="bg-white rounded-xl p-6 hover:shadow-hover transition-shadow cursor-pointer border border-border"
            >
              <div className="text-center">
                <div className="text-4xl mb-4 font-bold text-brand">{variant.number}</div>
                <h3 className="font-bold text-lg mb-2 text-text">{variant.label}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {variant.description || `Play with ${variant.number}-letter words`}
                </p>
                <button className="w-full bg-brand text-brand-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
                  Play
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Div>
  );
};

export const Languages = (props: any) => {
  const languages = [
    { code: 'EN', name: 'English (US)', flag: '🇺🇸' },
    { code: 'UK', name: 'English (UK)', flag: '🇬🇧' },
    { code: 'ES', name: 'Español', flag: '🇪🇸' },
    { code: 'FR', name: 'Français', flag: '🇫🇷' },
    { code: 'DE', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'PT', name: 'Português', flag: '🇵🇹' },
    { code: 'IT', name: 'Italiano', flag: '🇮🇹' },
    { code: 'RU', name: 'Русский', flag: '🇷🇺' },
  ];
  
  return (
    <Div className="py-16 px-4 bg-bg" {...props}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-text">
          Play Wordle in Different Languages
        </h2>
        <p className="text-xl text-gray-600 text-center mb-12">
          Guess the hidden words in different languages! It will be helpful for learning new words and improving foreign language skills.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {languages.map((lang) => (
            <button 
              key={lang.code}
              className="bg-card border-2 border-border hover:border-brand py-4 px-6 rounded-xl font-medium hover:shadow-hover transition-all text-center"
            >
              <div className="text-2xl mb-2">{lang.flag}</div>
              <div className="text-text font-bold">{lang.name}</div>
            </button>
          ))}
        </div>
      </div>
    </Div>
  );
};

export const Tools = ({ content, ...props }: any) => {
  // 使用传入的content或homepage配置中的tools内容
  const toolsConfig = content || homepageContent.tools;
  const tools = toolsConfig.items;
  const title = toolsConfig.title;

  // 按钮颜色配置
  const getButtonColor = (index: number) => {
    const colors = [
      'bg-green-500 hover:bg-green-600',
      'bg-blue-500 hover:bg-blue-600', 
      'bg-orange-500 hover:bg-orange-600',
      'bg-indigo-500 hover:bg-indigo-600'
    ];
    return colors[index % colors.length];
  };

  // 按钮图标配置
  const getButtonIcon = (index: number) => {
    const icons = ['💡', '⬆️', '👶', '🎮'];
    return icons[index % icons.length];
  };

  // 工具点击处理
  const handleToolClick = (tool: ToolItem) => {
    if (tool.url) {
      if (tool.url.startsWith('http')) {
        window.open(tool.url, '_blank');
      } else {
        window.location.href = tool.url;
      }
    } else {
      // 对于没有URL的工具，显示占位提示
      alert(`Opening ${tool.title}... (This feature will be available soon!)`);
    }
  };
  
  return (
    <Div id="tools" className="py-16 px-4 bg-bg" {...props}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-text">{title}</h2>
        
        <div className="space-y-8">
          {tools.map((tool: ToolItem, i: number) => (
            <div 
              key={i} 
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
            >
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{tool.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 max-w-2xl mx-auto">
                  {tool.description}
                </p>
                <button 
                  onClick={() => handleToolClick(tool)}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all hover:scale-105 text-white ${getButtonColor(i)}`}
                >
                  <span className="text-lg">{getButtonIcon(i)}</span>
                  {tool.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Div>
  );
};

export const HowToPlay = ({ variantOnly, ...props }: any) => (
  <Div id="how-to-play" className="py-16 px-4 bg-card" {...props}>
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12 text-text">How to play</h2>
      
      <div className="space-y-8">
        <div className="bg-white rounded-xl p-8 shadow-lg">
          <p className="text-lg text-gray-700 mb-6">
            You have to guess the hidden word in 6 tries and the color of the letters changes to show how close you are.
          </p>
          
          <p className="text-lg text-gray-700 mb-6">
            To start the game, just enter any word, for example:
          </p>
          
          {/* 游戏示例 */}
          <div className="space-y-4 mb-8">
            <div className="flex gap-1 justify-center">
              {['T', 'A', 'B', 'L', 'E'].map((letter, i) => (
                <div 
                  key={i} 
                  className={`w-12 h-12 border-2 rounded flex items-center justify-center font-bold text-lg ${
                    letter === 'E' ? 'bg-success text-white border-success' :
                    ['A', 'L'].includes(letter) ? 'bg-warning text-white border-warning' :
                    'bg-gray-light border-gray-300'
                  }`}
                >
                  {letter}
                </div>
              ))}
            </div>
            
            <div className="text-center space-y-2 text-gray-700">
              <p><strong>T</strong>, <strong>B</strong> aren't in the target word at all.</p>
              <p><strong>A</strong>, <strong>L</strong> is in the word but in the wrong spot.</p>
              <p><strong>E</strong> is in the word and in the correct spot.</p>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="font-bold text-lg mb-4">Color marking:</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-light border border-gray-300 rounded"></div>
                <span>The letter isn't in the target word at all.</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-warning rounded"></div>
                <span>The letter is in the word but in the wrong spot.</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-success rounded"></div>
                <span>The letter is in the word and in the correct spot.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Div>
);

export const FAQ = ({ min, variantOnly, ...props }: any) => {
  const faqs = [
    {
      q: "What are the rules of the Wordly game?",
      a: "The main goal of the game is to guess the hidden word in 6 tries. In each line, you need to enter any word from 4 to 11 letters to find out what letters are in the target word. Depending on which word you entered, the letters will be highlighted in three colors."
    },
    {
      q: "What is the best word to start the game?",
      a: "At the beginning of the game, try to use a word without repeating letters and with as many vowels as possible, such as the word \"RADIO\". However, mathematician Grant Sanderson found that the best starting word is \"CRANE\" or \"SLOTH\", which includes frequently used letters."
    },
    {
      q: "What dictionary are you using?",
      a: "In American English, we use a dictionary from the Letterpress word list that includes a list of ~275,000 words. This dictionary is constantly updated with new words based on real feedback from people."
    },
    {
      q: "Why did I get a \"Word not found\" message?",
      a: "This alert message means that the given word was not found in our word bank. Try another word, or if you think the word is correct, let us know."
    },
    {
      q: "How to change the entered letter?",
      a: "If you want to change an incorrectly entered letter, just press the \"Backspace\" button, but remember that you cannot change the entered word."
    },
    {
      q: "Can I download the Wordly game?",
      a: "Of course, our game is available for free on AppStore and Google Play."
    },
    {
      q: "Can I guess a word to challenge my friends?",
      a: "Certainly! Just click on the icon (W+) in the top left corner, then guess any word from 4 to 11 letters (without spaces, hyphens, apostrophes) and click the \"Copy Link\" button."
    },
    {
      q: "Can I play in different languages?",
      a: "We have developed many versions of the Wordly Game for different languages and dictionaries. Now you can play in American English, UK English, Spanish, French, German, Portuguese, Italian, Dutch, Russian, Polish, Swedish, Irish, Czech, Greek, Turkish, Indonesian, and Filipino."
    },
    {
      q: "The game seems easy to me. Can I make it harder?",
      a: "You can make the game harder by turning on \"Hard Mode\" in the settings. Then any revealed hints must be used in subsequent guesses."
    },
    {
      q: "Can kids play Wordly?",
      a: "Wordly is suitable for all ages. This game will be especially useful for children to develop memory and logical thinking skills. We have developed a special edition for kids with a dictionary for children up to 8th grade."
    },
    {
      q: "The hidden word was incorrect. Can you fix this?",
      a: "If you think that the hidden word is wrong or incorrect, let us know. We will definitely fix this as soon as possible."
    }
  ];
  
  const displayedFaqs = variantOnly ? faqs.slice(0, min || 3) : faqs.slice(0, min || 11);
  
  return (
    <Div id="faq" className="py-16 px-4 bg-card" {...props}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-text">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {displayedFaqs.map((faq, i) => (
            <details key={i} className="bg-white border border-border rounded-xl p-6 hover:shadow-hover transition-shadow">
              <summary className="font-bold text-lg cursor-pointer text-text flex items-center">
                <span className="mr-3 text-brand">{i + 1}.</span>
                {faq.q}
              </summary>
              <div className="mt-4 text-gray-700 leading-relaxed">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </Div>
  );
};

export const Vote = (props: any) => {
  const [selectedRating, setSelectedRating] = React.useState(0);
  const [hoverRating, setHoverRating] = React.useState(0);
  
  return (
    <Div className="py-16 px-4 bg-bg" {...props}>
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4 text-text">Rate Wordly:</h2>
        
        {/* 星级评分 */}
        <div className="mb-6">
          <div className="flex justify-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                className={`text-4xl transition-colors ${
                  star <= (hoverRating || selectedRating) 
                    ? 'text-yellow-400' 
                    : 'text-gray-300'
                }`}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setSelectedRating(star)}
              >
                ★
              </button>
            ))}
          </div>
          
          <div className="flex justify-center gap-4 text-sm text-gray-600">
            <span>Awful</span>
            <span>Poor</span>
            <span>Average</span>
            <span>Good</span>
            <span>Excellent</span>
          </div>
        </div>
        
        {/* 当前评分显示 */}
        <div className="bg-card rounded-xl p-8 shadow-lg">
          <div className="text-6xl font-bold text-brand mb-2">4.7</div>
          <div className="text-gray-600 mb-4">/ 5</div>
          <div className="text-2xl text-gray-700 mb-4">20,148 votes</div>
          
          <div className="flex justify-center gap-4">
            <button className="bg-brand text-brand-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
              Submit Rating
            </button>
            <button className="border-2 border-brand text-brand px-6 py-2 rounded-lg font-medium hover:bg-brand hover:text-brand-foreground transition-colors">
              View Reviews
            </button>
          </div>
        </div>
      </div>
    </Div>
  );
};

export const WordFinder = (props: any) => (
  <Div className="py-16 px-4 bg-bg" {...props}>
    <div className="max-w-2xl mx-auto text-center">
      <div className="bg-card rounded-xl p-8 shadow-lg">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-3xl font-bold mb-4 text-text">Word Finder</h2>
        <p className="text-xl text-gray-600 mb-6">A smart assistant for word search</p>
        <button className="bg-brand text-brand-foreground px-8 py-3 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity">
          Try Word Finder
        </button>
      </div>
    </div>
  </Div>
);

export const Social = (props: any) => (
  <Div className="p-4" {...props}>
    <h2 className="text-lg font-bold mb-2">📱 Share</h2>
    <div className="flex gap-2">
      <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Twitter</button>
      <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">Facebook</button>
    </div>
  </Div>
);

export const registry: Record<string, React.ComponentType<any>> = {
  Hero,
  Ad,
  PopularGames,
  GameDesc,
  VariantGrid,
  Languages,
  Tools,
  HowToPlay,
  FAQ,
  Vote,
  Social,
};


