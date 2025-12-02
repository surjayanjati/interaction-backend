const cookie = require("cookie");

//// Funcion for parsing the cookie -----------------------------------------/

export function parseCookies(req: any) {
  console.log("this is header cookie");
  console.log(req.headers);
  const raw = req.headers.cookie;
  if (!raw) return { jwtToken: null, refreshToken: null };

  const parsed = cookie.parse(raw);
  return {
    jwtToken: parsed.jwtToken || null,
    refreshToken: parsed.refreshToken || null,
  };
}
