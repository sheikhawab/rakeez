/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // is export se hum nextjs ko btatey hain k out ki file jo host hoge wo kese ge
  // STATIC ya DYNAMIC
  output: "export", // static export for static HTML output
  
};

export default nextConfig;
