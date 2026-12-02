// ABOUTME: React component for embedding Jitsi Meet video conferences
// ABOUTME: Handles loading states, error display, and jitsi instance lifecycle

import React, { useEffect, CSSProperties, ReactElement } from 'react';
import useJitsi from './useJitsi';
import type { JitsiMeetExternalAPI, JitsiMeetOptions } from './types';

export interface JutsuProps extends Omit<JitsiMeetOptions, 'parentNode'> {
  // Component-specific props
  loadingComponent?: ReactElement;
  errorComponent?: ReactElement;
  containerStyles?: CSSProperties;
  jitsiContainerStyles?: CSSProperties;
  onError?: (error: string) => void;
  onJitsi?: (jitsi: JitsiMeetExternalAPI) => void;
}

export const Jutsu: React.FC<JutsuProps> = ({
  loadingComponent,
  errorComponent,
  containerStyles,
  jitsiContainerStyles,
  onError,
  onJitsi,
  ...options
}) => {
  const { loading, error, jitsi } = useJitsi({
    parentNode: 'jitsi-container',
    ...options,
  });

  useEffect(() => {
    if (jitsi && onJitsi) onJitsi(jitsi);
  }, [jitsi, onJitsi]);

  useEffect(() => {
    if (error && onError) onError(error);
  }, [error, onError]);

  return (
    <div style={{ ...{ width: '800px', height: '400px' }, ...containerStyles }}>
      {error && (errorComponent || <p>{error}</p>)}
      {!error && loading && (loadingComponent || <p>Loading ...</p>)}
      <div
        id="jitsi-container"
        style={{
          ...{
            display: loading ? 'none' : 'block',
            width: '100%',
            height: '100%',
          },
          ...jitsiContainerStyles,
        }}
      />
    </div>
  );
};
