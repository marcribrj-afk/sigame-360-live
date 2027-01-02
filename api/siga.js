export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Metodo nao permitido" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY nao configurada na Vercel" });
  try {
    const { empresa, textoRapido } = req.body || {};
    const prompt = `Voce e O SIGA, diretor estrategico da plataforma SIGA-ME ONE. Analise os dados reais da empresa: ${JSON.stringify(empresa || {})}. Entrada recente: ${String(textoRapido || "").slice(0, 1500)}. Responda APENAS um JSON valido com exatamente 3 planos curtos e praticos no formato: {"planos":[{"pilar":"Estancar Vazamentos","titulo":"...","acao":"...","impacto":"R$ ..."},{"pilar":"Potencializar o Que Funciona","titulo":"...","acao":"...","impacto":"R$ ..."},{"pilar":"Nova Frente de Receita","titulo":"...","acao":"...","impacto":"R$ ..."}]}`;
    const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + key;
    const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: 700, temperature: 0.4 } }) });
    const data = await r.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const clean = raw.replace(/```json|```/g, "").trim();
    return res.status(200).json(JSON.parse(clean));
  } catch (e) {
    return res.status(500).json({ error: "Falha ao processar diagnostico" });
  }
}

