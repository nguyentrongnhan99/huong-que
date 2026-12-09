import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const destination = request.nextUrl.clone();
  destination.pathname = destination.pathname.slice(3) || '/';
  if (destination.pathname.startsWith('/api/') || destination.pathname.startsWith('/en/')) {
    return new NextResponse(null, { status: 404 });
  }
  const headers = new Headers(request.headers);
  headers.set('x-mien-language', 'en');
  return NextResponse.rewrite(destination, { request: { headers } });
}

export const config = { matcher: '/en/:path*' };
