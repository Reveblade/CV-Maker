import type { ThemeTokens } from '@/themes/tokens'

type Props = {
  tokens: ThemeTokens
  children: string
  tight?: boolean
}

export function Heading({ tokens, children, tight }: Props) {
  return (
    <div
      style={{
        fontFamily: tokens.bodyFamily,
        fontSize: tokens.headingSize,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: tokens.accent,
        fontWeight: 700,
        margin: tight ? '6px 0 3px' : '8px 0 4px',
        paddingBottom: 3,
        borderBottom: `1px solid ${tokens.rule}`,
      }}
    >
      {children}
    </div>
  )
}
