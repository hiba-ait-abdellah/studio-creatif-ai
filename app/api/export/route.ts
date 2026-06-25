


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
import os from "os";

// Detect Vercel KV REST API credentials
const kvUrl = process.env.KV_REST_API_URL;
const kvToken = process.env.KV_REST_API_TOKEN;

// Local temporary directory fallback (use os.tmpdir() instead of process.cwd() to support read-only lambda filesystems)
const brandsDir = path.join(os.tmpdir(), "brands");

// Ensure the local directory exists when the server starts
try {
  fs.mkdirSync(brandsDir, { recursive: true });
} catch (e) {
  console.error("Failed to create local tmp brands dir:", e);
}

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

    // Use request host so QR works on any network (LAN, ngrok, production)
    const proto = request.headers.get("x-forwarded-proto") || "http";
    const host = request.headers.get("host") || "localhost:3000";
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || `${proto}://${host}`;
    const shareUrl = `${baseUrl}/share/${brandId}`;

    if (kvUrl && kvToken) {
      console.log(`💾 Saving brand ${brandId} to Vercel KV...`);
      // We store the data in Vercel KV/Upstash Redis using the HTTP REST API.
      // We set an expiration of 2 hours (7200 seconds) to match the QR code lifecycle.
      const response = await fetch(kvUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${kvToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(["SET", `brand:${brandId}`, JSON.stringify(data), "EX", 7200]),
      });

      if (!response.ok) {
        throw new Error(`KV API returned ${response.status}: ${await response.text()}`);
      }
      console.log(`✅ Brand saved to Vercel KV: ${brandId}`);
      console.log(`   URL: ${shareUrl}`);
    } else {
      // Fallback: write to local temp directory
      const filePath = getBrandFilePath(brandId);
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      console.log(`✅ Brand saved to local temp file: ${filePath}`);
      console.log(`   URL: ${shareUrl}`);
    }

    return NextResponse.json({ success: true, shareUrl, qrData: shareUrl });
  } catch (error: any) {
    console.error("❌ Export failed:", error);
    return NextResponse.json({ error: "Erreur export.", details: error.message }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID requis." }, { status: 400 });
  }

  try {
    if (kvUrl && kvToken) {
      console.log(`🔍 Retrieving brand ${id} from Vercel KV...`);
      const response = await fetch(kvUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${kvToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(["GET", `brand:${id}`]),
      });

      if (!response.ok) {
        throw new Error(`KV API returned ${response.status}`);
      }

      const resBody = await response.json();
      if (resBody.result) {
        const data = JSON.parse(resBody.result);
        console.log(`✅ Brand retrieved from Vercel KV: ${id}`);
        return NextResponse.json({ data });
      } else {
        console.warn(`❌ Brand not found in Vercel KV: ${id}`);
        return NextResponse.json({ error: "Introuvable ou expiré." }, { status: 404 });
      }
    } else {
      // Fallback: read from local temp directory
      const filePath = getBrandFilePath(id);
      if (fs.existsSync(filePath)) {
        const fileContents = fs.readFileSync(filePath, "utf-8");
        const data = JSON.parse(fileContents);
        console.log(`✅ Brand retrieved from local temp file: ${filePath}`);
        return NextResponse.json({ data });
      } else {
        console.warn(`❌ Brand temp file not found: ${filePath}`);
        return NextResponse.json({ error: "Introuvable ou expiré." }, { status: 404 });
      }
    }
  } catch (error: any) {
    console.error(`❌ Error reading brand ${id}:`, error);
    return NextResponse.json({ error: "Erreur lors de la lecture des données.", details: error.message }, { status: 500 });
  }
}