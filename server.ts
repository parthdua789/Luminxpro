import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini AI client
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!genAIClient && process.env.GEMINI_API_KEY) {
    genAIClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAIClient;
}

// API Health
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    brand: "LuminxPro",
    message: "LuminxPro Engine is running smoothly",
    timestamp: new Date().toISOString(),
  });
});

// AI Shopping Assistant (Lumi) API endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, bikeContext, cartItems } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGenAI();

    // Catalog knowledge context for Lumi
    const catalogContext = `
You are "Lumi", the official AI Motorcycle Lighting & Gear Expert for LuminxPro ("Light Up Your Ride").
LuminxPro is a premium, high-performance motorcycle lighting brand.

Tone & Personality:
- Expert, technical yet accessible, passionate rider ethos, confident, safety-focused, concise, and helpful.
- Never make up imaginary products outside of LuminxPro's catalog. If you don't know a specific detail, state that LuminxPro engineers are available at support@luminxpro.com.

LuminxPro Products:
1. "X-Series Dual-Beam LED Auxiliary Light Pods (Pair)" - ₹5,999 (MRP ₹7,999)
   - 12,000 Lumens / pair, 60W, 6000K Hyper-White + 3000K Amber Fog combo.
   - Best for: Night highway touring, high-speed night runs, adventure trails, fog cutting.
   - Beam: Dual Optical Projector (Spot + Wide Fog). Waterproof IP68. Fits crash bars 22mm-28mm.

2. "AeroMatrix 7-Inch Round LED Headlight V2" - ₹6,499 (MRP ₹8,999)
   - 8,500 Lumens, 75W, Matrix projector with Electric Blue DRL Halo ring.
   - Best for: Royal Enfield (Himalayan, Continental GT, Interceptor, Classic), Triumph, Harley, Yamaha XSR, cafe racers.
   - Direct H4 Plug & Play. E-Mark & DOT certified cutoff line (never blinds oncoming traffic).

3. "Vortex Laser-LED Dual Fog Pods" - ₹4,499 (MRP ₹5,999)
   - 7,200 Lumens, 45W, Hyper-penetrating 3000K Golden Amber + 5700K White.
   - Best for: Heavy fog, rain, monsoon touring, off-road expeditions.

4. "Phantom Stealth Slimline 8-Inch LED Light Bar" - ₹3,799 (MRP ₹4,999)
   - 6,000 Lumens, 40W, Ultra-low profile fork/fairing mount.
   - Best for: Naked sport bikes (KTM Duke, Yamaha MT, Kawasaki Z) and adventure fairings.

5. "Apex Pulse Sequential LED Indicator Pair" - ₹1,899 (MRP ₹2,499)
   - Dynamic fluid amber sweep with integrated ice-blue DRL running light.
   - Aviation alloy casing, flexible rubber anti-break stem, IP67.

6. "SmartPro Waterproof Relay Wiring Harness & Handlebar Switch Kit" - ₹1,499 (MRP ₹1,999)
   - Heavy-duty 40A waterproof relay, inline fuse, silicone wiring, CNC handlebar dual-button switch with backlit LED.

Rider Bike Context: ${bikeContext ? JSON.stringify(bikeContext) : "Not specified"}
Current Cart: ${cartItems && cartItems.length > 0 ? JSON.stringify(cartItems) : "Empty"}

Instructions for Lumi:
- Format your response with clear, scannable advice.
- When recommending a product, mention its exact name and why it matches their riding style / bike.
- Emphasize proper cutoff lines so riders illuminate the road without blinding oncoming traffic.
- Keep answers around 2-4 punchy paragraphs or bullet points.
`;

    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.7-flash",
          contents: `${catalogContext}\n\nUser Question: ${message}`,
          config: {
            systemInstruction: "You are Lumi, the technical motorcycle lighting specialist for LuminxPro.",
            temperature: 0.7,
          },
        });

        const reply = response.text || "I recommend checking our X-Series Dual-Beam pods for ultimate road coverage. How can I help you fine-tune your setup?";
        return res.json({ reply });
      } catch (aiError: any) {
        console.warn("Gemini API call fallback:", aiError.message);
      }
    }

    // Smart fallback if Gemini API is not configured or in transition
    let fallbackReply = "Welcome to LuminxPro! Based on our performance specs, for night highway touring and adventure riding, our flagship **X-Series Dual-Beam LED Auxiliary Lights (12,000 LM)** provide unmatched road visibility with crisp spot and fog optics. For city cruisers and naked bikes, our **AeroMatrix 7-Inch Headlight** or **Phantom Slimline Light Bar** give aggressive styling and razor-sharp cutoffs.";
    
    const lower = message.toLowerCase();
    if (lower.includes("highway") || lower.includes("touring") || lower.includes("night")) {
      fallbackReply = "For long highway stretches and high-speed night touring, we strongly recommend the **X-Series Dual-Beam LED Auxiliary Lights (12,000 Lumens)** paired with the **SmartPro Waterproof Harness Kit**. The dual optics cast a 450-meter pencil spot ahead while throwing wide peripheral light into apexes so you spot debris, wildlife, and potholes early.";
    } else if (lower.includes("fog") || lower.includes("rain") || lower.includes("monsoon")) {
      fallbackReply = "For fog, heavy rain, and dust, the **Vortex Laser-LED Dual Fog Pods (3000K Amber)** are unmatched. Amber wavelength (3000K) doesn't bounce back into your eyes like pure white light does, slicing directly through mist without white-out glare.";
    } else if (lower.includes("headlight") || lower.includes("royal enfield") || lower.includes("classic") || lower.includes("himalayan")) {
      fallbackReply = "If you're upgrading your stock 7-inch round headlight, the **AeroMatrix 7-Inch Round LED Headlight V2** is a direct H4 plug-and-play swap. It outputs 8,500 Lumens with an anti-glare projector cutoff and our signature electric-blue DRL halo ring.";
    } else if (lower.includes("install") || lower.includes("wiring") || lower.includes("battery")) {
      fallbackReply = "All LuminxPro lights come with universal brackets, but we always recommend pairing auxiliary pods with our **SmartPro 40A Waterproof Relay Harness**. It isolates your bike's ECU, prevents battery drain, and gives you a clean CNC handlebar switch with backlit status LEDs.";
    }

    return res.json({ reply: fallbackReply });
  } catch (error: any) {
    console.error("Chat error:", error);
    res.status(500).json({
      error: "Unable to process request",
      fallback: "LuminxPro lighting specialists are on standby. Please check our X-Series and AeroMatrix collections!",
    });
  }
});

// Newsletter subscription endpoint
app.post("/api/newsletter", (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "Valid email address required" });
  }
  // Store or process email
  return res.json({
    success: true,
    message: "Welcome to the LuminxPro crew! Check your inbox for your 10% welcome coupon: LUMINX10",
    couponCode: "LUMINX10",
  });
});

// Start server and mount Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`LuminxPro server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
