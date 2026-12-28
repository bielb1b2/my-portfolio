import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Ignora arquivos internos, estáticos e a página /design-system.
  matcher: ["/((?!api|_next|_vercel|design-system|.*\\..*).*)"],
};
