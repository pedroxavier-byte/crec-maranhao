const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // O quadro dos agentes passou para a aba "Agentes do Novo Pronacampo"
    return [
      { source: '/agentes/territoriais', destination: '/agentes#quadro', permanent: false },
      { source: '/escolas', destination: '/escolas/campo', permanent: false },
      { source: '/escolas/municipais', destination: '/escolas/campo', permanent: false },
    ];
  },
  webpack: (config) => {
    config.resolve.alias['@data'] = path.resolve(__dirname, '../data');
    config.resolve.alias['@tipos'] = path.resolve(__dirname, '../types');
    return config;
  },
};

module.exports = nextConfig;
