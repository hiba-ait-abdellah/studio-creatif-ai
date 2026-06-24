import { NextRequest, NextResponse } from 'next/server'
import { generateBrandDNA } from '@/lib/groq'
import { findMatchingMockCase } from '@/lib/mockData'
import { replicate } from '@/lib/replicate'

// ✅ Retry wrapper - waits retry_after seconds on 429
async function runWithRetry(
  model: string,
  input: Record<string, unknown>,
  retries = 3
): Promise<string[]> {
  if (!replicate) throw new Error('Replicate not configured')  // ✅ add this line
  
  for (let i = 0; i < retries; i++) {
    try {
      const output = await replicate.run(model as `${string}/${string}`, { input })
      return output as string[]
    } catch (err: unknown) {
      const apiErr = err as { response?: { status?: number; headers?: { get?: (k: string) => string | null } } }
      const status = apiErr?.response?.status
      const retryAfter = parseInt(apiErr?.response?.headers?.get?.('retry-after') || '10')

      if (status === 429 && i < retries - 1) {
        console.log(`⏳ Rate limited - waiting ${retryAfter}s before retry ${i + 1}/${retries - 1}...`)
        await new Promise(r => setTimeout(r, retryAfter * 1000))
      } else {
        throw err
      }
    }
  }
  throw new Error('Max retries reached')
}

export async function POST(req: NextRequest) {
  let body: { brief?: string; positioning?: string; sector?: string; keywords?: string[] } = {}

  try {
    body = await req.json()
    const { brief, positioning, sector, keywords } = body

    if (!brief || !positioning) {
      return NextResponse.json({ error: 'Brief and positioning required' }, { status: 400 })
    }

    const timeoutMs = parseInt(process.env.API_TIMEOUT_MS || '12000')
    const timeoutPromise = new Promise<null>((resolve) =>
      setTimeout(() => resolve(null), timeoutMs)
    )

    // Run Groq generation
    const apiPromise = generateBrandDNA(brief, positioning)
    const result = await Promise.race([apiPromise, timeoutPromise])

    // Timeout → fallback to mock data
    if (!result) {
      console.log('⚠️ Timeout - using mock data fallback')
      const kw = keywords?.length ? keywords : brief.toLowerCase().split(' ')
      const mockCase = findMatchingMockCase(sector || '', kw, positioning)
      return NextResponse.json({
        id: mockCase.id,
        brandName: mockCase.id.replace(/-/g, ' '),
        tagline: mockCase.brandDNA.tone,
        moodWords: [],
        brandDNA: mockCase.brandDNA,
        posterImageUrl: mockCase.posterImageUrl,
        labelImageUrl: mockCase.labelImageUrl,
        socialScript: mockCase.socialScript,
        isFallback: true
      })
    }

    // ✅ Groq succeeded - now generate images
    let posterImageUrl = getPosterPlaceholder(positioning)
    let labelImageUrl = getLabelPlaceholder(positioning)

    if (replicate) {
      try {
        console.log('🎨 Generating images with Replicate...')

        // ✅ Sequential + retry on 429
        const posterOutput = await runWithRetry(
          "black-forest-labs/flux-schnell",
          {
            prompt: `Professional product advertisement poster for ${brief}, ${positioning} positioning, Moroccan aesthetic, high quality commercial photography, clean layout, elegant design, product showcase, premium look`,
            num_outputs: 1,
          }
        )

        const labelOutput = await runWithRetry(
          "black-forest-labs/flux-schnell",
          {
            prompt: `Product label design for ${brief}, ${positioning} style, minimalist, elegant, Moroccan patterns, circular label, white background, high resolution, clean typography, professional`,
            num_outputs: 1,
          }
        )

        posterImageUrl = posterOutput[0]
        labelImageUrl = labelOutput[0]
        console.log('✅ Real images generated')

      } catch (imageError) {
        console.log('⚠️ Image generation failed - using placeholders:', imageError)
      }
    } else {
      console.log('ℹ️ Replicate not configured - using placeholder images')
    }

    let cleanBrandName = (result.brandName || brief.split(' ').slice(0, 2).join(' ')).trim()
    cleanBrandName = cleanBrandName.replace(/^[""']+|[""']+$|/g, '').trim()

    const brandId = `${cleanBrandName.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString(36).slice(-4)}`

    return NextResponse.json({
      id: brandId,
      brandName: cleanBrandName,
      tagline: result.tagline || result.tone || '',
      moodWords: result.moodWords || [],
      sector: sector || '',
      keywords: keywords || [],
      positioning,

      brandDNA: {
        slogans: result.slogans || [],
        palette: result.palette || [],
        tone: result.tone || '',
        modelType: result.modelType || 'bottle',
      },

      posterImageUrl,
      labelImageUrl,

      socialScript: {
        opening: result.socialScript?.opening || '',
        gestures: result.socialScript?.gestures || [],
        voiceover: result.socialScript?.voiceover || '',
        hashtags: result.socialScript?.hashtags || [],
        soundtrack: result.socialScript?.soundtrack || {
          trackName: "Original Score",
          description: "Atmospheric texture",
          tempo: "60 BPM",
          texture: "Organic",
          instruments: []
        },
        cinematography: result.socialScript?.cinematography || {
          colorGrade: "Cinematic",
          lens: "35mm",
          lighting: "Natural"
        }
      },

      isFallback: false
    })

  } catch (error) {
    console.error('❌ Generate API error:', error)
    const kw = (body.brief || '').toLowerCase().split(' ')
    const mockCase = findMatchingMockCase(body.sector || '', kw, body.positioning || null)
    return NextResponse.json({
      id: mockCase.id,
      brandName: mockCase.id.replace(/-/g, ' '),
      tagline: mockCase.brandDNA.tone,
      moodWords: [],
      brandDNA: mockCase.brandDNA,
      posterImageUrl: mockCase.posterImageUrl,
      labelImageUrl: mockCase.labelImageUrl,
      socialScript: mockCase.socialScript,
      isFallback: true
    })
  }
}

function getPosterPlaceholder(positioning: string): string {
  const seeds: Record<string, number> = {
    premium: 10,
    naturel: 20,
    jeune: 30,
    authentic: 40,
    'eco-chic': 50
  }
  return `https://picsum.photos/seed/${seeds[positioning] ?? 1}/800/800`
}

function getLabelPlaceholder(positioning: string): string {
  const seeds: Record<string, number> = {
    premium: 40,
    naturel: 50,
    jeune: 60,
    authentic: 70,
    'eco-chic': 80
  }
  return `https://picsum.photos/seed/${seeds[positioning] ?? 70}/512/512`
}
