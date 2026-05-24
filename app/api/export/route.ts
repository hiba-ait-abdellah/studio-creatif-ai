import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { brandId, brandName, data } = body;

    if (!brandId) {
      return NextResponse.json(
        { error: "L'identifiant de la marque est requis." },
        { status: 400 }
      );
    }

    // Stub registering the brand share data in memory or db
    console.log(`Registered brand export/share for: ${brandName} (${brandId})`);

    // In a production setup, we would save this to a database and return a unique URL for the QR code.
    const shareUrl = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/share/${brandId}`;

    return NextResponse.json({
      success: true,
      shareUrl,
      qrData: shareUrl,
      exportedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Export registration failed:", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de l'enregistrement de l'export." },
      { status: 500 }
    );
  }
}
