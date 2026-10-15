'use strict';

// IP de quem conectou, chave de todos os limites por IP das rotas.
//
// Vem do X-Real-IP. Medido na produção do SaferLegacy (mesma borda do Railway,
// domínio em CNAME direto, sem Cloudflare) em 15/10/2026: X-Forwarded-For chega
// como "<cliente>, <nó da borda>" e X-Real-IP como "<cliente>"; o que o cliente
// manda nos dois é descartado pela borda. req.ip, com trust proxy 1, dá o nó da
// borda (46.151.194.129 ou .130), o mesmo para todo mundo: com a chave padrão
// do express-rate-limit, cada limite virava um contador só para todos (5
// petshops cadastrados por hora na plataforma inteira, 90 páginas da vitrine
// por minuto somando todos os visitantes).
//
// É comportamento observado, não contrato documentado do Railway. Se o domínio
// passar por outro proxy (Cloudflare com proxy ligado) ou o Railway mudar a
// borda, refazer a medição. Sem o cabeçalho (desenvolvimento, testes), cai no req.ip.
function ipDoCliente(req) {
  const real = req.headers['x-real-ip'];
  if (typeof real === 'string' && real.trim()) return real.trim();
  return req.ip || (req.socket && req.socket.remoteAddress) || 'desconhecido';
}

module.exports = { ipDoCliente };
