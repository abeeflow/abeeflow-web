// '/VetSuite/' y '/vetsuite' son la misma página.
export const normalizePath = (pathname: string) => pathname.replace(/\/+$/, '').toLowerCase();
