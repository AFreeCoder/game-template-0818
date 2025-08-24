"use client";
import React from "react";
import { homepageContent } from "@/config/homepage-content";
import { brandConfig } from "@/config/brand-config";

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
function Div({ className, children, id, ...rest }: any) {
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
  
  return <div className={className || ""} id={id} {...domProps}>{children}</div>;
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
function AdSlot({ slotId, size, className, ...props }: AdSlotProps) {
  // 广告尺寸配置
  const adSizes: Record<AdSize, { width: number | string; height: number }> = {
    banner: { width: 728, height: 90 },
    leaderboard: { width: 970, height: 250 },
    rectangle: { width: 336, height: 280 },
    mobile_banner: { width: 320, height: 100 },
    large_mobile_banner: { width: 320, height: 100 },
    responsive: { width: '100%', height: 100 },
  };

  const currentSize = adSizes[size || "rectangle"];

  return (
    <div className={`flex justify-center ${className || ""}`}>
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
          <img 
            src={brandConfig.logo.path} 
            alt={brandConfig.logo.alt} 
            className="mx-auto mb-2" 
            style={{width: brandConfig.logo.width, height: brandConfig.logo.height}} 
          />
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

export const Ad = ({ slotId, size, className, ...props }: any) => (
  <AdSlot slotId={slotId} size={size || "rectangle"} className={className || "my-4"} {...props} />
);

export const PopularGames = ({ content, max, ...props }: any) => {
  const games = content?.games || [];
  const title = content?.title || "";
  const displayGames = games.slice(0, max || games.length);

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
              className="bg-card rounded-xl p-6 hover:shadow-hover transition-shadow border border-border"
            >
              <div className="text-4xl mb-4 text-center">{game.icon}</div>
              <h3 className="font-bold text-lg mb-2 text-center text-text">{game.name}</h3>
              <p className="text-sm text-gray-600 text-center leading-relaxed">{game.description}</p>
              <button className="w-full mt-4 bg-brand text-brand-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity cursor-pointer">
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
  const variants = content?.items || [];
  const title = content?.title || "";
  const subtitle = content?.subtitle || "";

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
          {variants.map((variant: any, index: number) => (
            <div
              key={variant.slug || index}
              onClick={() => handleVariantClick(variant)}
              className="bg-white rounded-xl p-6 hover:shadow-hover transition-shadow border border-border"
            >
              <div className="text-center">
                <div className="text-4xl mb-4">{variant.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-text">{variant.name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {variant.description}
                </p>
                <button className="w-full bg-brand text-brand-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity cursor-pointer">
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
  const toolsConfig = content || {};
  const tools = toolsConfig.items || [];
  const title = toolsConfig.title || "";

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

export const FAQ = ({ content, min, variantOnly, ...props }: any) => {
  const faqConfig = content || {};
  const faqs = faqConfig.items || [];
  
  const displayedFaqs = variantOnly ? faqs.slice(0, min || faqs.length) : faqs.slice(0, min || faqs.length);
  
  return (
    <Div id="faq" className="py-16 px-4 bg-card" {...props}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-text">{faqConfig.title || ""}</h2>
        <div className="space-y-4">
          {displayedFaqs.map((faq: any, i: number) => (
            <details key={i} open className="bg-white border border-border rounded-xl p-6 hover:shadow-hover transition-shadow">
              <summary className="font-bold text-lg text-text flex items-center">
                <span className="mr-3 text-brand">{i + 1}.</span>
                {faq.question}
              </summary>
              <div className="mt-4 text-gray-700 leading-relaxed">
                {faq.answer}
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
  const [showFireworks, setShowFireworks] = React.useState(false);
  
  // 根据评分4.1，显示4颗星星点亮
  const currentRating = 4.1;
  const filledStars = Math.floor(currentRating);
  
  const handleStarClick = (star: number) => {
    setSelectedRating(star);
    setShowFireworks(true);
    // 3秒后隐藏烟花效果
    setTimeout(() => setShowFireworks(false), 3000);
  };
  
  return (
    <Div className="py-8 px-4 bg-amber-50 relative overflow-hidden" {...props}>
      {/* 烟花效果 */}
      {showFireworks && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="firework firework-1">✨</div>
          <div className="firework firework-2">💫</div>
          <div className="firework firework-3">⭐</div>
          <div className="firework firework-4">🌟</div>
          <div className="firework firework-5">💫</div>
          <div className="firework firework-6">✨</div>
          <div className="firework firework-7">⭐</div>
          <div className="firework firework-8">🌟</div>
        </div>
      )}
      
      <div className="max-w-4xl mx-auto">
        {/* 标题和评分行 - 更紧凑的布局 */}
        <div className="flex items-center justify-center gap-6">
          <h2 className="text-2xl font-bold text-gray-800">Rate Wordly:</h2>
          
          {/* 星级评分 - 根据当前评分显示点亮状态 */}
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                className={`text-2xl transition-colors ${
                  star <= (hoverRating || selectedRating || filledStars) 
                    ? 'text-yellow-400' 
                    : 'text-gray-300'
                }`}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => handleStarClick(star)}
              >
                ★
              </button>
            ))}
          </div>
          
          {/* 评分显示 */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-gray-800">4.1/5</span>
            <span className="text-base text-gray-600">3,257 votes</span>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .firework {
          position: absolute;
          font-size: 1.5rem;
          animation: firework-animation 2s ease-out forwards;
          opacity: 0;
          pointer-events: none;
        }
        
        .firework-1 {
          top: 15%;
          left: 15%;
          animation-delay: 0s;
        }
        
        .firework-2 {
          top: 25%;
          right: 20%;
          animation-delay: 0.1s;
        }
        
        .firework-3 {
          top: 45%;
          left: 45%;
          animation-delay: 0.2s;
        }
        
        .firework-4 {
          bottom: 25%;
          left: 25%;
          animation-delay: 0.3s;
        }
        
        .firework-5 {
          bottom: 15%;
          right: 15%;
          animation-delay: 0.4s;
        }
        
        .firework-6 {
          top: 35%;
          left: 35%;
          animation-delay: 0.5s;
        }
        
        .firework-7 {
          top: 55%;
          right: 35%;
          animation-delay: 0.6s;
        }
        
        .firework-8 {
          bottom: 35%;
          right: 35%;
          animation-delay: 0.7s;
        }
        
        @keyframes firework-animation {
          0% {
            opacity: 0;
            transform: scale(0) translateY(0);
          }
          20% {
            opacity: 1;
            transform: scale(1) translateY(-10px);
          }
          40% {
            opacity: 1;
            transform: scale(1.3) translateY(-20px);
          }
          60% {
            opacity: 0.8;
            transform: scale(1.1) translateY(-15px);
          }
          80% {
            opacity: 0.4;
            transform: scale(0.9) translateY(-5px);
          }
          100% {
            opacity: 0;
            transform: scale(0.5) translateY(0);
          }
        }
        
        /* 添加更多烟花粒子效果 */
        .firework::before,
        .firework::after {
          content: '';
          position: absolute;
          width: 4px;
          height: 4px;
          background: radial-gradient(circle, #ff6b6b, transparent);
          border-radius: 50%;
          animation: particle-animation 1.5s ease-out forwards;
        }
        
        .firework::before {
          top: -10px;
          left: -10px;
          animation-delay: 0.2s;
        }
        
        .firework::after {
          bottom: -10px;
          right: -10px;
          animation-delay: 0.4s;
        }
        
        @keyframes particle-animation {
          0% {
            opacity: 0;
            transform: scale(0) translate(0, 0);
          }
          50% {
            opacity: 1;
            transform: scale(1) translate(10px, -10px);
          }
          100% {
            opacity: 0;
            transform: scale(0) translate(20px, -20px);
          }
        }
      `}</style>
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

export const Social = (props: any) => {
  const [isClient, setIsClient] = React.useState(false);
  
  React.useEffect(() => {
    setIsClient(true);
  }, []);
  
  const handleShare = (platform: string, url: string) => {
    if (typeof window === 'undefined') return;
    
    const shareUrl = encodeURIComponent(window.location.href);
    const shareText = encodeURIComponent('Check out this awesome word game!');
    
    let shareLink = '';
    switch (platform) {
      case 'facebook':
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
        break;
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`;
        break;
      case 'tumblr':
        shareLink = `https://www.tumblr.com/share/link?url=${shareUrl}&description=${shareText}`;
        break;
      case 'messenger':
        shareLink = `https://www.facebook.com/dialog/send?link=${shareUrl}&app_id=YOUR_APP_ID`;
        break;
      case 'snapchat':
        // Snapchat 分享需要特殊的处理
        shareLink = url;
        break;
      case 'email':
        shareLink = `mailto:?subject=Check out Wordly&body=${shareText}%0A%0A${shareUrl}`;
        break;
      default:
        shareLink = url;
    }
    
    if (shareLink) {
      window.open(shareLink, '_blank', 'width=600,height=400');
    }
  };

  // 服务器端渲染时显示静态内容
  if (!isClient) {
    return (
      <Div className="py-4 px-4 bg-white" {...props}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-4">
            <div className="text-center mr-6">
              <div className="text-3xl font-bold text-gray-900">98</div>
              <div className="text-sm text-gray-600">Shares</div>
            </div>
            <div className="flex gap-3">
              <div className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1 rounded-lg font-medium">
                <span className="text-lg font-bold">f</span>
                <span>Share</span>
              </div>
              <div className="flex items-center gap-2 bg-black text-white px-4 py-1 rounded-lg font-medium">
                <span className="text-lg font-bold">𝕏</span>
                <span>Tweet</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-700 text-white px-4 py-1 rounded-lg font-medium">
                <span className="text-lg font-bold">t</span>
                <span>Share</span>
              </div>
              <div className="flex items-center gap-2 bg-blue-500 text-white px-4 py-1 rounded-lg font-medium">
                <span className="text-lg">💬</span>
                <span>Share</span>
              </div>
              <div className="flex items-center gap-2 bg-yellow-400 text-white px-4 py-1 rounded-lg font-medium">
                <span className="text-lg">👻</span>
                <span>Snap</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-500 text-white px-4 py-1 rounded-lg font-medium">
                <span className="text-lg">✉️</span>
                <span>Email</span>
              </div>
            </div>
          </div>
        </div>
      </Div>
    );
  }

  // 客户端渲染时使用动态配置
  const { brandConfig } = require('../config/brand-config');

  return (
    <Div className="py-4 px-4 bg-white" {...props}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-4">
          {/* 分享数量 */}
          <div className="text-center mr-6">
            <div className="text-3xl font-bold text-gray-900">{brandConfig.social.shareCount || 98}</div>
            <div className="text-sm text-gray-600">Shares</div>
          </div>
          
          {/* 社交分享按钮 */}
          <div className="flex gap-3">
            {/* Facebook */}
            {brandConfig.social.facebook && (
              <button 
                onClick={() => handleShare('facebook', brandConfig.social.facebook)}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <span className="text-lg font-bold">f</span>
                <span>Share</span>
              </button>
            )}
            
            {/* Twitter/X */}
            {brandConfig.social.twitter && (
              <button 
                onClick={() => handleShare('twitter', brandConfig.social.twitter)}
                className="flex items-center gap-2 bg-black text-white px-4 py-1 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                <span className="text-lg font-bold">𝕏</span>
                <span>Tweet</span>
              </button>
            )}
            
            {/* Tumblr */}
            {brandConfig.social.tumblr && (
              <button 
                onClick={() => handleShare('tumblr', brandConfig.social.tumblr)}
                className="flex items-center gap-2 bg-gray-700 text-white px-4 py-1 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                <span className="text-lg font-bold">t</span>
                <span>Share</span>
              </button>
            )}
            
            {/* Messenger */}
            {brandConfig.social.messenger && (
              <button 
                onClick={() => handleShare('messenger', brandConfig.social.messenger)}
                className="flex items-center gap-2 bg-blue-500 text-white px-4 py-1 rounded-lg font-medium hover:bg-blue-600 transition-colors"
              >
                <span className="text-lg">💬</span>
                <span>Share</span>
              </button>
            )}
            
            {/* Snapchat */}
            {brandConfig.social.snapchat && (
              <button 
                onClick={() => handleShare('snapchat', brandConfig.social.snapchat)}
                className="flex items-center gap-2 bg-yellow-400 text-white px-4 py-1 rounded-lg font-medium hover:bg-yellow-500 transition-colors"
              >
                <span className="text-lg">👻</span>
                <span>Snap</span>
              </button>
            )}
            
            {/* Email */}
            {brandConfig.social.email && (
              <button 
                onClick={() => handleShare('email', brandConfig.social.email)}
                className="flex items-center gap-2 bg-gray-500 text-white px-4 py-1 rounded-lg font-medium hover:bg-gray-600 transition-colors"
              >
                <span className="text-lg">✉️</span>
                <span>Email</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </Div>
  );
};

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


