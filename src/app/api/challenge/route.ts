import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const date = searchParams.get('date') || new Date().toISOString().split('T')[0]; // YYYY-MM-DD
  
  // 生成当日挑战种子（基于日期的简单哈希）
  const seed = date.split('-').map(x => parseInt(x)).reduce((a, b) => a + b, 0);
  
  return NextResponse.json({
    date,
    seed,
    challenge: {
      id: `daily-${date}`,
      type: 'wordle',
      word: 'GAMES', // 占位：实际应从词库选择
      hints: ['G****', '*A***', '**M**'],
      difficulty: 'medium',
      timeLimit: 300, // 5分钟
    }
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { challengeId, score, time, completed } = body;
    
    // 占位：保存挑战结果
    console.log(`Challenge result: ${challengeId}, score: ${score}, time: ${time}s, completed: ${completed}`);
    
    // 模拟排行榜位置
    const position = Math.floor(Math.random() * 100) + 1;
    
    return NextResponse.json({
      success: true,
      result: {
        challengeId,
        score,
        time,
        completed,
        position,
        totalParticipants: Math.floor(Math.random() * 1000) + 500,
      }
    });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
