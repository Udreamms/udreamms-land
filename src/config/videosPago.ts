/**
 * Videos de pago: van en Firebase Storage medios-2027-pago/ (sin lectura pública) y se piden con
 * /api/medios/video, que revisa qué compró el estudiante y entrega un enlace firmado por unas horas.
 * El resto de videos (web, bienvenida y páginas públicas /libro/*) va en medios-2027/, con lectura pública.
 */
export const VIDEOS_PAGO: Record<string, "programa" | "libro"> = {
  "2027308ac066b85235c0833055e2fcf7": "programa",
  "7d9258f6dc7999bac5f3498b602fa4a9": "programa",
  "455c7d52eae070ffcfa291b50878953e": "programa",
  "29e0905600c595260e5d9b347a978b79": "programa",
  "aa68ac8bb445582cfef05df44c15fc83": "programa",
  "22d4d77eab6774b091e3d05b211a0cca": "programa",
  "d8544d76428cacacbf5727f09f62aa10": "programa",
  "33aab0c8a033fedf87eae2445b7fe1dd": "programa",
  "e05c281fd87cf8b2cd954bee93278691": "programa",
  "38abb6a52ad7b5a92610f4131b770d25": "libro",
  "05ca84572814eefd8019e985b7b3ff54": "programa",
  "34a3143b9cc3a8f51d61e6f805802091": "programa",
  "4e380bec7330ce7f9916947dab17e8c7": "programa",
  "8494aa8656fef100ce994a54b59b6337": "programa",
  "fa2aa655fc8685c5653e8bd9143dc054": "programa",
  "733ac70c388ef039450388ada6e63061": "programa",
};
