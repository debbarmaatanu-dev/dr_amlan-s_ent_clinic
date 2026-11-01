import {describe, expect, it} from '@jest/globals';
import {render} from '@testing-library/react';
import {ClipLoader} from './ClipLoader';

describe('ClipLoader', () => {
  it('renders a status spinner with the requested size and color', () => {
    const {container} = render(
      <ClipLoader size={20} color="#ffffff" loading={true} />,
    );
    const spinner = container.querySelector('.clip-loader');

    expect(spinner).not.toBeNull();
    expect(spinner).toHaveAttribute('role', 'status');
    expect(spinner).toHaveStyle({
      width: '20px',
      height: '20px',
      borderTopColor: '#ffffff',
    });
  });

  it('returns null when loading is false', () => {
    const {container} = render(<ClipLoader loading={false} />);
    expect(container.querySelector('.clip-loader')).toBeNull();
  });
});
