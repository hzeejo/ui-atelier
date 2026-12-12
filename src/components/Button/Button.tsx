import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 모양. Figma 의 Variant 속성과 같아요 */
  variant?: ButtonVariant;
  /** 크기. Figma 의 Size 속성과 같아요 */
  size?: ButtonSize;
  /** 가로 폭을 부모에 꽉 채울지 */
  fullWidth?: boolean;
  /** 글자 앞에 붙는 아이콘 */
  leadingIcon?: ReactNode;
  children: ReactNode;
}

/**
 * 기본 버튼. hover · focus · active · disabled 는 props 가 아니라 CSS 상태로 처리해요.
 * (Figma 의 State 속성은 Storybook 에서 상태별 스토리로 확인합니다)
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leadingIcon,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={['ua-button', className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-size={size}
      data-full-width={fullWidth || undefined}
      {...rest}
    >
      {leadingIcon && (
        <span className="ua-button__icon" aria-hidden="true">
          {leadingIcon}
        </span>
      )}
      <span className="ua-button__label">{children}</span>
    </button>
  );
}
