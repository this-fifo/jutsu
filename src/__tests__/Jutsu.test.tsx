// ABOUTME: Comprehensive tests for the Jutsu React component
// ABOUTME: Tests loading states, error handling, styling, callbacks, and hook integration

import { describe, it, expect, mock, beforeEach } from 'bun:test';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { Jutsu } from '../Jutsu';
import type { JitsiMeetExternalAPI } from '../types';

// Mock the useJitsi hook
const mockUseJitsi = mock((props: any) => ({
  loading: false,
  error: null,
  jitsi: null,
}));

// Mock the useJitsi module
mock.module('../useJitsi', () => ({
  default: mockUseJitsi,
}));

describe('Jutsu Component', () => {
  beforeEach(() => {
    mockUseJitsi.mockClear();
  });

  it('renders loading component while loading', () => {
    mockUseJitsi.mockReturnValue({
      loading: true,
      error: null,
      jitsi: null,
    });

    render(
      <Jutsu
        roomName="test-room"
        loadingComponent={<div>Custom Loading...</div>}
      />
    );

    expect(screen.getByText('Custom Loading...')).toBeDefined();
  });

  it('renders default loading message when no custom component provided', () => {
    mockUseJitsi.mockReturnValue({
      loading: true,
      error: null,
      jitsi: null,
    });

    render(<Jutsu roomName="test-room" />);

    expect(screen.getByText('Loading ...')).toBeDefined();
  });

  it('renders error component on error', () => {
    mockUseJitsi.mockReturnValue({
      loading: false,
      error: 'Test error message',
      jitsi: null,
    });

    render(
      <Jutsu
        roomName="test-room"
        errorComponent={<div>Custom Error</div>}
      />
    );

    expect(screen.getByText('Custom Error')).toBeDefined();
  });

  it('renders default error message when no custom component provided', () => {
    mockUseJitsi.mockReturnValue({
      loading: false,
      error: 'Connection failed',
      jitsi: null,
    });

    render(<Jutsu roomName="test-room" />);

    expect(screen.getByText('Connection failed')).toBeDefined();
  });

  it('renders jitsi container when loaded successfully', () => {
    const mockJitsi = {} as JitsiMeetExternalAPI;

    mockUseJitsi.mockReturnValue({
      loading: false,
      error: null,
      jitsi: mockJitsi,
    });

    const { container } = render(<Jutsu roomName="test-room" />);

    const jitsiContainer = container.querySelector('#jitsi-container');
    expect(jitsiContainer).toBeDefined();
    expect(jitsiContainer?.style.display).toBe('block');
  });

  it('hides jitsi container while loading', () => {
    mockUseJitsi.mockReturnValue({
      loading: true,
      error: null,
      jitsi: null,
    });

    const { container } = render(<Jutsu roomName="test-room" />);

    const jitsiContainer = container.querySelector('#jitsi-container');
    expect(jitsiContainer).toBeDefined();
    expect(jitsiContainer?.style.display).toBe('none');
  });

  it('applies custom containerStyles', () => {
    mockUseJitsi.mockReturnValue({
      loading: false,
      error: null,
      jitsi: null,
    });

    const customStyles = {
      width: '1200px',
      height: '600px',
      backgroundColor: 'red',
    };

    const { container } = render(
      <Jutsu roomName="test-room" containerStyles={customStyles} />
    );

    const outerContainer = container.firstChild as HTMLElement;
    expect(outerContainer.style.width).toBe('1200px');
    expect(outerContainer.style.height).toBe('600px');
    expect(outerContainer.style.backgroundColor).toBe('red');
  });

  it('applies default containerStyles when not provided', () => {
    mockUseJitsi.mockReturnValue({
      loading: false,
      error: null,
      jitsi: null,
    });

    const { container } = render(<Jutsu roomName="test-room" />);

    const outerContainer = container.firstChild as HTMLElement;
    expect(outerContainer.style.width).toBe('800px');
    expect(outerContainer.style.height).toBe('400px');
  });

  it('applies custom jitsiContainerStyles', () => {
    mockUseJitsi.mockReturnValue({
      loading: false,
      error: null,
      jitsi: null,
    });

    const customStyles = {
      border: '2px solid blue',
      borderRadius: '10px',
    };

    const { container } = render(
      <Jutsu roomName="test-room" jitsiContainerStyles={customStyles} />
    );

    const jitsiContainer = container.querySelector('#jitsi-container') as HTMLElement;
    expect(jitsiContainer.style.border).toBe('2px solid blue');
    expect(jitsiContainer.style.borderRadius).toBe('10px');
  });

  it('calls onJitsi callback with jitsi instance', () => {
    const onJitsiMock = mock(() => {});
    const mockJitsi = { test: 'jitsi-instance' } as any;

    mockUseJitsi.mockReturnValue({
      loading: false,
      error: null,
      jitsi: mockJitsi,
    });

    render(<Jutsu roomName="test-room" onJitsi={onJitsiMock} />);

    expect(onJitsiMock).toHaveBeenCalledTimes(1);
    expect(onJitsiMock).toHaveBeenCalledWith(mockJitsi);
  });

  it('does not call onJitsi when jitsi is null', () => {
    const onJitsiMock = mock(() => {});

    mockUseJitsi.mockReturnValue({
      loading: false,
      error: null,
      jitsi: null,
    });

    render(<Jutsu roomName="test-room" onJitsi={onJitsiMock} />);

    expect(onJitsiMock).not.toHaveBeenCalled();
  });

  it('calls onError callback with error', () => {
    const onErrorMock = mock(() => {});
    const testError = 'Test error';

    mockUseJitsi.mockReturnValue({
      loading: false,
      error: testError,
      jitsi: null,
    });

    render(<Jutsu roomName="test-room" onError={onErrorMock} />);

    expect(onErrorMock).toHaveBeenCalledTimes(1);
    expect(onErrorMock).toHaveBeenCalledWith(testError);
  });

  it('does not call onError when error is null', () => {
    const onErrorMock = mock(() => {});

    mockUseJitsi.mockReturnValue({
      loading: false,
      error: null,
      jitsi: null,
    });

    render(<Jutsu roomName="test-room" onError={onErrorMock} />);

    expect(onErrorMock).not.toHaveBeenCalled();
  });

  it('passes through all options to useJitsi hook', () => {
    mockUseJitsi.mockReturnValue({
      loading: false,
      error: null,
      jitsi: null,
    });

    const options = {
      roomName: 'my-room',
      domain: 'custom.jitsi.com',
      jwt: 'test-token',
      displayName: 'John Doe',
      subject: 'Test Meeting',
      password: 'secret',
      onMeetingEnd: mock(() => {}),
      configOverwrite: { startWithAudioMuted: true },
      interfaceConfigOverwrite: { SHOW_CHROME_EXTENSION_BANNER: false },
      devices: { audioInput: 'device-1' },
      userInfo: { email: 'test@example.com' },
    };

    render(<Jutsu {...options} />);

    expect(mockUseJitsi).toHaveBeenCalledTimes(1);

    const calledWith = mockUseJitsi.mock.calls[0][0];
    expect(calledWith.parentNode).toBe('jitsi-container');
    expect(calledWith.roomName).toBe('my-room');
    expect(calledWith.domain).toBe('custom.jitsi.com');
    expect(calledWith.jwt).toBe('test-token');
    expect(calledWith.displayName).toBe('John Doe');
    expect(calledWith.subject).toBe('Test Meeting');
    expect(calledWith.password).toBe('secret');
    expect(calledWith.onMeetingEnd).toBeDefined();
    expect(calledWith.configOverwrite).toEqual({ startWithAudioMuted: true });
    expect(calledWith.interfaceConfigOverwrite).toEqual({ SHOW_CHROME_EXTENSION_BANNER: false });
    expect(calledWith.devices).toEqual({ audioInput: 'device-1' });
    expect(calledWith.userInfo).toEqual({ email: 'test@example.com' });
  });

  it('does not pass component-specific props to useJitsi', () => {
    mockUseJitsi.mockReturnValue({
      loading: false,
      error: null,
      jitsi: null,
    });

    render(
      <Jutsu
        roomName="test-room"
        loadingComponent={<div>Loading</div>}
        errorComponent={<div>Error</div>}
        containerStyles={{ width: '100px' }}
        jitsiContainerStyles={{ height: '100px' }}
        onError={mock(() => {})}
        onJitsi={mock(() => {})}
      />
    );

    const calledWith = mockUseJitsi.mock.calls[0][0];
    expect(calledWith.loadingComponent).toBeUndefined();
    expect(calledWith.errorComponent).toBeUndefined();
    expect(calledWith.containerStyles).toBeUndefined();
    expect(calledWith.jitsiContainerStyles).toBeUndefined();
    expect(calledWith.onError).toBeUndefined();
    expect(calledWith.onJitsi).toBeUndefined();
  });
});
