import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { Button } from './Button';

const meta = preview.meta({
  component: Button,
  args: { children: '저장하기', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
});

export const Primary = meta.story({
  args: { variant: 'primary' },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: '저장하기' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const Secondary = meta.story({ args: { variant: 'secondary', children: '취소' } });

export const Ghost = meta.story({ args: { variant: 'ghost', children: '더 보기' } });

export const Danger = meta.story({ args: { variant: 'danger', children: '삭제' } });

export const Small = meta.story({ args: { size: 'sm' } });

export const Large = meta.story({ args: { size: 'lg' } });

export const FullWidth = meta.story({
  args: { fullWidth: true, children: '신청하기' },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, args }) => {
    const button = canvas.getByRole('button', { name: '저장하기' });
    await expect(button).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});

/** Figma 컴포넌트 세트와 나란히 대조할 때 쓰는 전체 표 */
export const AllVariants = meta.story({
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: 16, alignItems: 'center' }}>
      {(['primary', 'secondary', 'ghost', 'danger'] as const).map((variant) =>
        (['sm', 'md', 'lg'] as const).map((size) => (
          <Button key={`${variant}-${size}`} variant={variant} size={size}>
            {variant} · {size}
          </Button>
        )),
      )}
    </div>
  ),
});
