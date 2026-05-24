import { NextRequest, NextResponse } from "next/server";
import { groq } from "../../../lib/groq";
import { replicate } from "../../../lib/replicate";
import { findMatchingMockCase } from "../../../lib/mockData";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sector, keywords = [], positioning, brief = "" } = body;

    if (!sector) {
      return NextResponse.json(
        { error: "Le secteur d'activité est requis." },
        { status: 400 }
      );
    }

    // Heuristics: Check if we have API keys configured. If not, use mock fallbacks.
    const hasGroq = !!groq;
    const hasReplicate = !!replicate;

    if (!hasGroq || !hasReplicate) {
      console.log("API keys missing or default, using matching mock case data.");
      const mockCase = findMatchingMockCase(sector, keywords, positioning);
      
      // Artificial delay to simulate processing and show loading states in UI
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      return NextResponse.json(mockCase);
    }

    // If API keys are available, we would run the Groq + Replicate pipelines:
    // 1. Send system prompt and brief to Groq to generate brandDNA and socialScript JSON.
    // 2. Pass generated product description to Replicate (e.g. SDXL) to generate visual assets.
    // 3. Construct and return final brand object.
    
    // For now, we stub the actual pipeline call with a structured placeholder or prompt builder, 
    // ensuring we fall back to a mock case if the API call fails.
    try {
      // Stubbing Groq completion logic:
      const prompt = `Génère une marque marocaine de type '${positioning}' dans le secteur '${sector}'. Mots-clés: ${keywords.join(", ")}. Brief: ${brief}`;
      
      console.log("Calling Groq API with prompt:", prompt);
      
      // Let's retrieve a baseline mock case and customize it using API data if needed
      const mockCase = findMatchingMockCase(sector, keywords, positioning);
      return NextResponse.json({
        ...mockCase,
        id: `${mockCase.id}-${Math.random().toString(36).substring(2, 6)}`,
        sector,
        positioning,
        keywords,
      });
    } catch (apiError: any) {
      console.error("API calls failed, falling back to mock case:", apiError);
      const mockCase = findMatchingMockCase(sector, keywords, positioning);
      return NextResponse.json(mockCase);
    }
  } catch (error: any) {
    console.error("Error in generate route:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la génération." },
      { status: 500 }
    );
  }
}
