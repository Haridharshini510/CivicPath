/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy:    { DEFAULT:'#0d1b2a', mid:'#1b4965', light:'#1e3a5f' },
        saffron: { DEFAULT:'#e07b1f', light:'#f5a142', pale:'#fef3e2' },
        cream:   { DEFAULT:'#f8f6f0', alt:'#ede9e0' },
        success: '#15803d',
        warning: '#b45309',
        error:   '#c53030',
      },
      fontFamily: {
        display: ['Fraunces','Georgia','serif'],
        body:    ['DM Sans','system-ui','sans-serif'],
        mono:    ['JetBrains Mono','monospace'],
      },
      borderRadius: {
        sm:'6px', DEFAULT:'10px', lg:'16px', xl:'24px'
      },
      boxShadow: {
        xs:'0 1px 3px rgba(13,27,42,0.06)',
        sm:'0 2px 8px rgba(13,27,42,0.08)',
        md:'0 4px 20px rgba(13,27,42,0.12)',
        lg:'0 8px 40px rgba(13,27,42,0.18)',
      },
      keyframes: {
        fadeUp:  { from:{opacity:'0',transform:'translateY(16px)'}, to:{opacity:'1',transform:'translateY(0)'} },
        fadeIn:  { from:{opacity:'0'}, to:{opacity:'1'} },
        bounce:  { '0%,100%':{transform:'translateY(0)',opacity:'0.5'}, '50%':{transform:'translateY(-5px)',opacity:'1'} },
        pulse:   { '0%,100%':{transform:'scale(1)'}, '50%':{transform:'scale(1.06)'} },
        shimmer: { '0%':{backgroundPosition:'-400px 0'}, '100%':{backgroundPosition:'400px 0'} },
      },
      animation: {
        'fade-up': 'fadeUp 0.5s cubic-bezier(0.4,0,0.2,1) both',
        'fade-in': 'fadeIn 0.3s ease both',
        'bounce-dot': 'bounce 1.1s infinite',
        'pulse-dot':  'pulse 2s infinite',
        shimmer: 'shimmer 1.4s infinite',
        spin: 'spin 0.8s linear infinite',
      },
    },
  },
  plugins: [],
}