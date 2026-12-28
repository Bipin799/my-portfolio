// .lintstagedrc.mjs
// Using functions so lint-staged never appends file paths to the command.
// This prevents the Windows "command line is too long" error when staging many files.
export default {
  '*.{js,jsx,ts,tsx}': () => 'eslint src --ext .js,.jsx,.ts,.tsx --fix',
  '*.{js,jsx,ts,tsx,css,scss,md}': () =>
    'prettier --write "src/**/*.{js,jsx,ts,tsx,css,scss,md}"',
};
