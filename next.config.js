module.exports = { async rewrites() { const b = process.env.BACKEND_URL; return b ? [{ source: '/api/:path*', destination: `${b}/api/:path*` }] : []; } };
