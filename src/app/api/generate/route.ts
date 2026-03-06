import { NextRequest, NextResponse } from 'next/server';
import { ImageGenerationClient, Config, HeaderUtils, APIError } from 'coze-coding-dev-sdk';

export async function POST(request: NextRequest) {
  console.log('[API] Image generation request received');

  try {
    const body = await request.json();
    const { prompt, size, count = 1, image } = body;

    console.log('[API] Request params:', { prompt: prompt?.substring(0, 50), size, count });

    // 验证必需参数
    if (!prompt || typeof prompt !== 'string') {
      console.error('[API] Invalid prompt');
      return NextResponse.json(
        { error: 'Prompt is required and must be a string' },
        { status: 400 }
      );
    }

    // 提取请求头并转发
    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);

    // 初始化客户端，增加超时配置
    const config = new Config({
      timeout: 60000, // 60秒超时
    });
    const client = new ImageGenerationClient(config, customHeaders);

    // 构建请求参数
    const generateParams: any = {
      prompt,
      size: size || '2K',
    };

    // 可选参数
    if (image) {
      generateParams.image = image;
    }

    console.log('[API] Starting image generation...');

    if (count > 1) {
      // 批量生成
      const requests = Array(count).fill(null).map(() => ({
        prompt,
        size: size || '2K',
        ...(image ? { image } : {})
      }));

      console.log('[API] Batch generating', count, 'images');

      const responses = await client.batchGenerate(requests);
      const results = responses.map((response, i) => {
        const helper = client.getResponseHelper(response);
        if (helper.success && helper.imageUrls.length > 0) {
          console.log(`[API] Image ${i + 1} generated successfully`);
          return { success: true, imageUrl: helper.imageUrls[0], index: i };
        } else {
          console.error(`[API] Image ${i + 1} failed:`, helper.errorMessages);
          return { success: false, error: helper.errorMessages, index: i };
        }
      });

      return NextResponse.json({ results });
    } else {
      // 单张生成
      const response = await client.generate(generateParams);
      const helper = client.getResponseHelper(response);

      if (helper.success && helper.imageUrls.length > 0) {
        const imageUrl = helper.imageUrls[0];
        console.log('[API] Image generated successfully:', imageUrl.substring(0, 100));

        return NextResponse.json({
          success: true,
          imageUrl: imageUrl,
        });
      } else {
        console.error('[API] Generation failed:', helper.errorMessages);
        return NextResponse.json(
          {
            error: helper.errorMessages.join(', ') || 'Image generation failed'
          },
          { status: 500 }
        );
      }
    }
  } catch (error) {
    console.error('[API] Unexpected error:', error);

    // 特定错误处理
    if (error instanceof APIError) {
      console.error('[API] API Error:', {
        message: error.message,
        statusCode: error.statusCode
      });
      return NextResponse.json(
        { error: `API Error: ${error.message}` },
        { status: error.statusCode || 500 }
      );
    }

    if (error instanceof Error) {
      if (error.message.includes('timeout') || error.message.includes('ETIMEDOUT')) {
        return NextResponse.json(
          { error: 'Request timeout. Please try again.' },
          { status: 504 }
        );
      }

      if (error.message.includes('ECONNREFUSED') || error.message.includes('ENOTFOUND')) {
        return NextResponse.json(
          { error: 'Network error. Please check your connection.' },
          { status: 503 }
        );
      }
    }

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? String(error) : undefined
      },
      { status: 500 }
    );
  }
}
