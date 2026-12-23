import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// Confirm this Place ID against the game's official Roblox page before deployment.
const PLACE_ID = process.env.ROBLOX_PLACE_ID || "107778070777162";

app.use(express.static("public"));

app.get("/api/servers", async (_req, res) => {
  try {
    const url = new URL(`https://games.roblox.com/v1/games/${PLACE_ID}/servers/Public`);
    url.searchParams.set("sortOrder", "Desc");
    url.searchParams.set("limit", "50");

    const response = await fetch(url, {
      headers: { "Accept": "application/json" },
      signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
      return res.status(response.status).json({
        error: `Roblox respondió con HTTP ${response.status}. Intenta más tarde.`
      });
    }

    const payload = await response.json();
    const servers = (payload.data || []).map((s) => ({
      id: s.id,
      playing: s.playing,
      maxPlayers: s.maxPlayers,
      ping: s.ping ?? null,
      fps: s.fps ?? null
    }));

    res.set("Cache-Control", "no-store");
    res.json({
      placeId: PLACE_ID,
      fetchedAt: new Date().toISOString(),
      servers,
      nextPageCursor: payload.nextPageCursor ?? null,
      note: "Roblox no publica qué huevos hay dentro de cada servidor."
    });
  } catch (error) {
    res.status(502).json({
      error: "No se pudo consultar Roblox. Puede ser un problema temporal o de disponibilidad de su API.",
      detail: error.name === "TimeoutError" ? "Tiempo de espera agotado." : undefined
    });
  }
});

app.get("/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`STEAL AN EGG RADAR listo en http://localhost:${PORT}`);
});
