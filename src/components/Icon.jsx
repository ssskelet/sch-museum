export function Icon({ name, size = 24, strokeWidth = 1.6 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false,
  }

  switch (name) {
    case 'menu':
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      )
    case 'close':
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      )
    case 'play':
      return (
        <svg {...common}>
          <path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'pause':
      return (
        <svg {...common}>
          <path d="M9 5v14M15 5v14" strokeWidth="2.4" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )
    case 'church':
      return (
        <svg {...common}>
          <path d="M12 3v4M10 5h4" />
          <path d="M12 7c-2.2 1.6-3.2 3.2-3.2 5v9h6.4v-9c0-1.8-1-3.4-3.2-5z" />
          <path d="M5 21h14M9.4 16.5h5.2" />
        </svg>
      )
    case 'book':
      return (
        <svg {...common}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 0 4 23z" />
          <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5A2.5 2.5 0 0 1 20 23z" />
        </svg>
      )
    case 'hands':
      return (
        <svg {...common}>
          <path d="M7 13l-2.5 2.5a2 2 0 0 0 0 2.8l1.2 1.2a2 2 0 0 0 2.8 0L12 16" />
          <path d="M17 13l2.5 2.5a2 2 0 0 1 0 2.8l-1.2 1.2a2 2 0 0 1-2.8 0L12 16" />
          <path d="M8 11l2.5-2.5a2.1 2.1 0 0 1 3 0L16 11" />
          <path d="M5 9l3-3M19 9l-3-3" />
        </svg>
      )
    case 'candle':
      return (
        <svg {...common}>
          <path d="M12 3c1.4 1.8 2 3.1 2 4.2a2 2 0 0 1-4 0C10 6.1 10.6 4.8 12 3z" />
          <path d="M9 10h6v11H9zM7 21h10M12 10v11" />
        </svg>
      )
    case 'location':
      return (
        <svg {...common}>
          <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      )
    default:
      return null
  }
}
