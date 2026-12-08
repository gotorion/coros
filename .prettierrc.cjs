module.exports = {
  trailingComma: 'es5',
  semi: true,
  bracketSpacing: true,
  singleQuote: true,
  plugins: ['prettier-plugin-tailwindcss'],
  // Windows checkouts are CRLF while the repo stores LF; 'auto' keeps the
  // first existing line ending so a local run does not rewrite every file.
  endOfLine: 'auto',
};
