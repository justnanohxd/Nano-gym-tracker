    /* ===== Personaje v2.1: pixel art RPG con piezas de Liberated Pixel Cup (ver CREDITOS-ARTE.md) ===== */
    const AV_SKINS = { "#ffdbac": "s1", "#f1c27d": "s2", "#e0ac69": "s3", "#c68642": "s4", "#8d5524": "s5" };
    const AV_HAIR_COLORS = { "#101414": "black", "#421603": "dbrown", "#81310a": "chestnut", "#e09e2b": "blonde", "#cb0000": "red", "#0041b4": "blue" };
    const AV_HAIR_STYLES = ["short", "anime", "ponytail", "long"];
    function avHex(h) { h = String(h || "").replace("#", ""); if (h.length === 3) h = h.split("").map(c => c + c).join(""); const n = parseInt(h, 16) || 0; return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
    function avNearest(hex, table) {
      const [r, g, b] = avHex(hex);
      let best = null, bd = Infinity;
      for (const k in table) { const [r2, g2, b2] = avHex(k); const dd = (r - r2) ** 2 + (g - g2) ** 2 + (b - b2) ** 2; if (dd < bd) { bd = dd; best = table[k]; } }
      return best;
    }
    function avatarLayers(av) {
      const bt = av.body === "female" ? "female" : "male";
      const skin = avNearest(av.skin || "#e0ac69", AV_SKINS);
      const hairStyle = AV_HAIR_STYLES.includes(av.hair) ? av.hair : "short";
      const hairCol = av.hat === "saiyan" ? "gold" : avNearest(av.hairColor || "#101414", AV_HAIR_COLORS);
      const top = wardrobeCatalog.top.some(t => t.id === av.top) ? av.top : "tee_blue";
      const bottom = wardrobeCatalog.bottom.some(b => b.id === av.bottom) ? av.bottom : "short_dark";
      const feet = bottom === "leg_titan" ? "armour" : "shoes";
      const L = [`top_${bt}_${top}_b`, `body_${bt}_${skin}_f`, `feet_${bt}_${feet}_f`, `bottom_${bt}_${bottom}_f`, `top_${bt}_${top}_f`];
      if (av.acc === "belt" || av.acc === "straps") L.push(`acc_${bt}_${av.acc}_f`);
      if (av.glasses) L.push(`glasses_${bt}_f`);
      if (av.hat !== "spartan") L.push(`hair_${bt}_${hairStyle}_${hairCol}_f`);
      if (["headband", "cap", "spartan", "laurel"].includes(av.hat)) L.push(`hat_${bt}_${av.hat}_f`);
      return L;
    }
    const AV_HAS_BACK = new Set(["top_male_robe_mythic_b", "top_female_robe_mythic_b"]);

    function renderAvatarSVG(av, size = 140) {
      av = av || {};
      const S = 2.7, X = 60 - 32 * S, Y = 146 - 62 * S; // cuadro 64x64 de LPC, de frente
      const imgs = avatarLayers(av)
        .filter(n => !n.endsWith("_b") || AV_HAS_BACK.has(n))
        .map(n => `<image href="img/avatar/${n}.png" x="${X}" y="${Y}" width="${64 * S}" height="${64 * S}" preserveAspectRatio="none" style="image-rendering:pixelated"/>`).join("");
      const aura = av.hat === "saiyan" ? `<ellipse cx="60" cy="86" rx="48" ry="66" fill="#fde047" opacity="0.16"/><ellipse cx="60" cy="86" rx="38" ry="56" fill="#fde047" opacity="0.18"/>` : "";
      // objetos en la mano (pixel art simple, en la mano derecha del dibujo)
      const hx = X + 46.5 * S, hy = Y + 50 * S;
      const px = (x, y, w, h, c) => `<rect x="${(hx + x * S).toFixed(1)}" y="${(hy + y * S).toFixed(1)}" width="${(w * S).toFixed(1)}" height="${(h * S).toFixed(1)}" fill="${c}"/>`;
      let hand = "";
      if (av.acc === "shaker") hand = px(0, -7, 5, 1, "#0f172a") + px(0, -6, 5, 7, "#38bdf8") + px(1, -5, 1, 5, "#e0f2fe") + px(0, 1, 5, 1, "#0369a1");
      else if (av.acc === "burger") hand = px(-1, -5, 7, 2, "#f59e0b") + px(-1, -3, 7, 1, "#22c55e") + px(-1, -2, 7, 1, "#7c2d12") + px(-1, -1, 7, 2, "#d97706") + px(1, -5, 1, 1, "#fef3c7") + px(3, -5, 1, 1, "#fef3c7");
      else if (av.acc === "dumbbell") hand = px(-3, -1, 9, 1, "#94a3b8") + px(-4, -4, 2, 7, "#fbbf24") + px(5, -4, 2, 7, "#fbbf24") + px(-4, -4, 2, 1, "#fde68a") + px(5, -4, 2, 1, "#fde68a");
      return `
        <svg width="${size}" height="${size * 1.25}" viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
          ${aura}<ellipse cx="60" cy="146" rx="20" ry="3" fill="#000" opacity="0.3"/>${imgs}${hand}
        </svg>
      `;
    }
