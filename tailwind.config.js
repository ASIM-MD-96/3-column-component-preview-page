module.exports = {
  content: ['./*.html'],
  theme: {
    screens: {
      sm: '375px',
      md: '576px',
      lg: '1020px',
      xl: '1440px',
    },
    extend: {
      colors: {
        brightOrange: 'hsl(31, 77%, 52%)',
        darkCyan: 'hsl(184, 100%, 22%)',
        veryDarkCyan:'hsl(179, 100%, 13%)',
        transparentWhite: 'hsla(0, 0%, 100%, 0.75)',
        veryLightGray: ' hsl(0, 0%, 95%)',
      },
      fontFamily: {
        'lexendDeca': ['Lexend Deca', 'sans-serif'],
        'BigShoulders': ['Big Shoulders', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
