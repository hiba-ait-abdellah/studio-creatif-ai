


// import { NextRequest, NextResponse } from "next/server";

// const brandStore = new Map<string, { data: any; createdAt: number }>();

// function cleanup() {
//   const now = Date.now();
//   for (const [key, val] of brandStore.entries()) {
//     if (now - val.createdAt > 2 * 60 * 60 * 1000) {
//       brandStore.delete(key);
//     }
//   }
// }

// export async function POST(request: NextRequest) {
//   try {
//     cleanup();
//     const body = await request.json();
//     const { brandId, data } = body;

//     if (!brandId) {
//       return NextResponse.json({ error: "brandId requis." }, { status: 400 });
//     }

//     brandStore.set(brandId, { data, createdAt: Date.now() });
    
//     const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
//     const shareUrl = `${baseUrl}/share/${brandId}`;

//     console.log(`✅ Brand registered: ${brandId}`);
//     console.log(`   URL: ${shareUrl}`);
//     console.log(`   Store size: ${brandStore.size}`);

//     return NextResponse.json({ success: true, shareUrl, qrData: shareUrl });
//   } catch (error: any) {
//     console.error("❌ Export failed:", error);
//     return NextResponse.json({ error: "Erreur export." }, { status: 500 });
//   }
// }

// export async function GET(request: NextRequest) {
//   const { searchParams } = new URL(request.url);
//   const id = searchParams.get("id");
  
//   if (!id) {
//     return NextResponse.json({ error: "ID requis." }, { status: 400 });
//   }

//   cleanup();
//   const entry = brandStore.get(id);
  
//   if (!entry) {
//     console.warn(`❌ Brand not found: ${id}`);
//     console.warn(`   Available: ${Array.from(brandStore.keys()).join(", ")}`);
//     return NextResponse.json({ error: "Introuvable ou expiré." }, { status: 404 });
//   }

//   console.log(`✅ Brand retrieved: ${id}`);
//   return NextResponse.json({ data: entry.data });
// }












// import { NextRequest, NextResponse } from "next/server";

// const brandStore = new Map<string, { data: any; createdAt: number }>();

// function cleanup() {
//   const now = Date.now();
//   for (const [key, val] of brandStore.entries()) {
//     if (now - val.createdAt > 2 * 60 * 60 * 1000) {
//       brandStore.delete(key);
//     }
//   }
// }

// export async function POST(request: NextRequest) {
//   try {
//     cleanup();
//     const body = await request.json();
//     const { brandId, data } = body;

//     if (!brandId) {
//       return NextResponse.json({ error: "brandId requis." }, { status: 400 });
//     }

//     brandStore.set(brandId, { data, createdAt: Date.now() });

//     // Use request host so QR works on any network (LAN, ngrok, production)
//     const proto = request.headers.get("x-forwarded-proto") || "http";
//     const host = request.headers.get("host") || "localhost:3000";
//     const baseUrl = process.env.NEXT_PUBLIC_APP_URL || `${proto}://${host}`;
//     const shareUrl = `${baseUrl}/share/${brandId}`;

//     console.log(`✅ Brand registered: ${brandId}`);
//     console.log(`   URL: ${shareUrl}`);
//     console.log(`   Store size: ${brandStore.size}`);

//     // ← shareUrl MUST be in the response so Step6 can put it in the QR code
//     return NextResponse.json({ success: true, shareUrl, qrData: shareUrl });
//   } catch (error: any) {
//     console.error("❌ Export failed:", error);
//     return NextResponse.json({ error: "Erreur export." }, { status: 500 });
//   }
// }

// export async function GET(request: NextRequest) {
//   const { searchParams } = new URL(request.url);
//   const id = searchParams.get("id");

//   if (!id) {
//     return NextResponse.json({ error: "ID requis." }, { status: 400 });
//   }

//   cleanup();
//   const entry = brandStore.get(id);

//   if (!entry) {
//     console.warn(`❌ Brand not found: ${id}`);
//     console.warn(`   Available: ${Array.from(brandStore.keys()).join(", ")}`);
//     return NextResponse.json({ error: "Introuvable ou expiré." }, { status: 404 });
//   }

//   console.log(`✅ Brand retrieved: ${id}`);
//   return NextResponse.json({ data: entry.data });
// }




import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Define a directory for our temporary brand data
const brandsDir = path.join(process.cwd(), "tmp", "brands");

// Ensure the directory exists when the server starts
fs.mkdirSync(brandsDir, { recursive: true });

function getBrandFilePath(id: string): string {
  // Sanitize ID to prevent directory traversal attacks
  const safeId = path.basename(id);
  return path.join(brandsDir, `${safeId}.json`);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { brandId, data } = body;

    if (!brandId) {
      return NextResponse.json({ error: "brandId requis." }, { status: 400 });
    }

    // Write the brand data to a JSON file
    const filePath = getBrandFilePath(brandId);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    // Use request host so QR works on any network (LAN, ngrok, production)
    const proto = request.headers.get("x-forwarded-proto") || "http";
    const host = request.headers.get("host") || "localhost:3000";
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || `${proto}://${host}`;
    const shareUrl = `${baseUrl}/share/${brandId}`;

    console.log(`✅ Brand saved to file: ${filePath}`);
    console.log(`   URL: ${shareUrl}`);

    return NextResponse.json({ success: true, shareUrl, qrData: shareUrl });
  } catch (error: any) {
    console.error("❌ Export failed:", error);
    return NextResponse.json({ error: "Erreur export." }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID requis." }, { status: 400 });
  }

  const filePath = getBrandFilePath(id);

  try {
    // Check if the brand file exists
    if (fs.existsSync(filePath)) {
      // Read the data from the file
      const fileContents = fs.readFileSync(filePath, "utf-8");
      const data = JSON.parse(fileContents);

      console.log(`✅ Brand retrieved from file: ${filePath}`);
      return NextResponse.json({ data });
    } else {
      // File not found
      console.warn(`❌ Brand file not found: ${filePath}`);
      return NextResponse.json({ error: "Introuvable ou expiré." }, { status: 404 });
    }
  } catch (error) {
    console.error(`❌ Error reading brand file ${filePath}:`, error);
    return NextResponse.json({ error: "Erreur lors de la lecture des données." }, { status: 500 });
  }
}