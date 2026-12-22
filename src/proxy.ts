import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const publicPaths = new Set(['/login']);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasSessionCookie = Boolean(request.cookies.get('session')?.value);

  if (pathname === '/') {
    return NextResponse.redirect(
      new URL(hasSessionCookie ? '/dashboard' : '/login', request.url),
    );
  }

  if (publicPaths.has(pathname)) {
    if (hasSessionCookie) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
  }

  if (!hasSessionCookie) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
