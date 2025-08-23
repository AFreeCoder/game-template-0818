import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, value, gameSlug } = body;
    
    // 占位：简单验证和模拟存储
    if (!type || !gameSlug) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    
    // 模拟限频检查（基于IP）
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    console.log(`Vote from ${ip}: ${type}=${value} for ${gameSlug}`);
    
    // 模拟返回聚合结果
    return NextResponse.json({
      success: true,
      aggregates: {
        likes: Math.floor(Math.random() * 1000),
        rating: (Math.random() * 2 + 3).toFixed(1), // 3.0-5.0
        difficulty: (Math.random() * 3 + 2).toFixed(1), // 2.0-5.0
      }
    });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const gameSlug = searchParams.get('gameSlug') || 'default';
  
  // 占位：返回模拟聚合数据
  return NextResponse.json({
    gameSlug,
    aggregates: {
      likes: Math.floor(Math.random() * 1000),
      rating: (Math.random() * 2 + 3).toFixed(1),
      difficulty: (Math.random() * 3 + 2).toFixed(1),
    }
  });
}
