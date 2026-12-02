// ABOUTME: TypeScript type definitions for Jitsi Meet External API
// ABOUTME: Comprehensive types for config, events, commands, and API methods

// ============================================================================
// Global Window Augmentation
// ============================================================================

declare global {
  interface Window {
    JitsiMeetExternalAPI: typeof JitsiMeetExternalAPI;
  }
}

// ============================================================================
// Core Configuration Types
// ============================================================================

export interface JitsiP2PConfig {
  enabled?: boolean;
  iceTransportPolicy?: 'all' | 'relay';
  backToP2PDelay?: number;
  enableUnifiedOnChrome?: boolean;
  stunServers?: Array<{ urls: string }>;
  codecPreferenceOrder?: string[];
  mobileCodecPreferenceOrder?: string[];
  screenshareCodec?: string;
  mobileScreenshareCodec?: string;
}

export interface JitsiBridgeChannel {
  preferSctp?: boolean;
  ignoreDomain?: string[];
}

export interface JitsiLobbyConfig {
  autoKnock?: boolean;
  enableChat?: boolean;
}

export interface JitsiSecurityUiConfig {
  hideLobbyButton?: boolean;
}

export interface JitsiBreakoutRoomsConfig {
  hideAddRoomButton?: boolean;
}

export interface JitsiSpeakerStatsConfig {
  disableSearch?: boolean;
  order?: 'name' | 'time';
}

export interface JitsiE2EPingConfig {
  maxConferenceSize?: number;
}

export interface JitsiGravatarConfig {
  baseUrl?: string;
}

export interface JitsiConstraints {
  video?: {
    height?: {
      ideal?: number;
      max?: number;
      min?: number;
    };
  };
}

/**
 * Configuration options for Jitsi Meet
 * See: https://jitsi.github.io/handbook/docs/dev-guide/dev-guide-configuration/
 */
export interface JitsiConfigOverwrite {
  // P2P Configuration
  p2p?: JitsiP2PConfig;

  // Bridge Channel
  bridgeChannel?: JitsiBridgeChannel;

  // Video Quality
  channelLastN?: number;
  startLastN?: number;
  resolution?: number;
  constraints?: JitsiConstraints;

  // Features
  enableLayerSuspension?: boolean;
  disableSimulcast?: boolean;
  disableRtx?: boolean;

  // WebRTC Settings
  webrtcIceTcpDisable?: boolean;
  webrtcIceUdpDisable?: boolean;
  useTurnUdp?: boolean;

  // Start Settings
  startWithAudioMuted?: boolean;
  startWithVideoMuted?: boolean;
  startVideoMuted?: number;
  startAudioOnly?: boolean;
  startSilent?: boolean;

  // Audio Settings
  stereo?: boolean;
  opusMaxAverageBitrate?: number;

  // Connection
  pcStatsInterval?: number;

  // Lobby
  lobby?: JitsiLobbyConfig;

  // Security
  securityUi?: JitsiSecurityUiConfig;

  // UI Features
  toolbarButtons?: string[];
  buttonsWithNotifyClick?: string[];

  // Breakout Rooms
  breakoutRooms?: JitsiBreakoutRoomsConfig;

  // Stats
  speakerStats?: JitsiSpeakerStatsConfig;

  // E2E Ping
  e2eping?: JitsiE2EPingConfig;

  // Other
  gravatar?: JitsiGravatarConfig;
  transcription?: Record<string, any>;

  // Allow additional properties
  [key: string]: any;
}

/**
 * Interface configuration (deprecated, use configOverwrite instead)
 * See: https://github.com/jitsi/jitsi-meet/blob/master/interface_config.js
 */
export interface JitsiInterfaceConfigOverwrite {
  DISABLE_DOMINANT_SPEAKER_INDICATOR?: boolean;
  TILE_VIEW_MAX_COLUMNS?: 1 | 2 | 3 | 4 | 5;
  [key: string]: any;
}

/**
 * User information passed to Jitsi
 */
export interface JitsiUserInfo {
  email?: string;
  displayName?: string;
  avatarUrl?: string;
}

/**
 * Device information
 */
export interface JitsiDevices {
  audioInput?: string;
  audioOutput?: string;
  videoInput?: string;
}

/**
 * Invitee information
 */
export interface JitsiInvitee {
  name?: string;
  email?: string;
}

/**
 * Options passed to JitsiMeetExternalAPI constructor
 */
export interface JitsiMeetOptions {
  // Required
  roomName: string;

  // Container
  parentNode?: HTMLElement;
  width?: string | number;
  height?: string | number;

  // Authentication
  jwt?: string;

  // User info
  userInfo?: JitsiUserInfo;

  // Devices
  devices?: JitsiDevices;

  // Configuration
  configOverwrite?: JitsiConfigOverwrite;
  interfaceConfigOverwrite?: JitsiInterfaceConfigOverwrite;

  // Other options
  lang?: string;
  invitees?: JitsiInvitee[];
  onload?: () => void;
  noSSL?: boolean;
}

// ============================================================================
// Event Types
// ============================================================================

export type JitsiEvent =
  // Conference
  | 'videoConferenceJoined'
  | 'videoConferenceLeft'
  | 'conferenceCreatedTimestamp'
  | 'passwordRequired'
  // Participants
  | 'participantJoined'
  | 'participantLeft'
  | 'participantKickedOut'
  | 'participantRoleChanged'
  | 'displayNameChange'
  | 'emailChange'
  | 'avatarChanged'
  | 'raiseHandUpdated'
  | 'dominantSpeakerChanged'
  // Media
  | 'audioMuteStatusChanged'
  | 'audioAvailabilityChanged'
  | 'audioOnlyChanged'
  | 'videoMuteStatusChanged'
  | 'videoAvailabilityChanged'
  | 'videoQualityChanged'
  | 'screenSharingStatusChanged'
  | 'contentSharingParticipantsChanged'
  // Errors
  | 'cameraError'
  | 'micError'
  | 'errorOccurred'
  // UI
  | 'tileViewChanged'
  | 'largeVideoChanged'
  | 'chatUpdated'
  | 'filmstripDisplayChanged'
  | 'participantsPaneToggled'
  | 'mouseEnter'
  | 'mouseLeave'
  | 'mouseMove'
  // Interactions
  | 'toolbarButtonClicked'
  | 'participantMenuButtonClick'
  | 'notificationTriggered'
  | 'customNotificationActionTriggered'
  // Moderation
  | 'moderationStatusChanged'
  | 'moderationParticipantApproved'
  | 'moderationParticipantRejected'
  | 'knockingParticipant'
  // Recording
  | 'recordingStatusChanged'
  | 'recordingLinkAvailable'
  | 'transcribingStatusChanged'
  | 'transcriptionChunkReceived'
  // Breakout Rooms
  | 'breakoutRoomsUpdated'
  // Subject
  | 'subjectChange'
  // Technical
  | 'dataChannelOpened'
  | 'peerConnectionFailure'
  | 'p2pStatusChanged'
  | 'suspendDetected'
  | 'browserSupport'
  | 'deviceListChanged'
  // Other
  | 'faceLandmarkDetected'
  | 'feedbackSubmitted'
  | 'log'
  | 'readyToClose';

// Event Payload Types
export interface VideoConferenceJoinedEvent {
  roomName: string;
  id: string;
  displayName: string;
  avatarURL: string;
  breakoutRoom: boolean;
}

export interface ParticipantJoinedEvent {
  id: string;
  displayName: string;
}

export interface ParticipantLeftEvent {
  id: string;
}

export interface ParticipantRoleChangedEvent {
  id: string;
  role: 'moderator' | 'participant' | 'none';
}

export interface AudioMuteStatusChangedEvent {
  muted: boolean;
}

export interface VideoMuteStatusChangedEvent {
  muted: boolean;
}

export interface ErrorOccurredEvent {
  name: string;
  type: 'CONFIG' | 'CONNECTION' | 'CONFERENCE';
  message: string;
  isFatal: boolean;
}

export interface P2PStatusChangedEvent {
  active: boolean;
}

// ============================================================================
// Command Types
// ============================================================================

export type JitsiCommand =
  // Basic
  | 'displayName'
  | 'toggleAudio'
  | 'toggleVideo'
  | 'hangup'
  // Conference
  | 'password'
  | 'subject'
  | 'localSubject'
  | 'toggleLobby'
  // UI
  | 'toggleFilmStrip'
  | 'toggleChat'
  | 'toggleRaiseHand'
  | 'toggleShareScreen'
  | 'toggleTileView'
  | 'toggleSubtitles'
  | 'toggleCamera'
  | 'toggleCameraMirror'
  | 'toggleVirtualBackgroundDialog'
  | 'toggleWhiteboard'
  | 'toggleParticipantsPane'
  // Video
  | 'setLargeVideoParticipant'
  | 'setVideoQuality'
  | 'setVirtualBackground'
  | 'setBlurredBackground'
  | 'pinParticipant'
  // Audio
  | 'setNoiseSuppressionEnabled'
  | 'setParticipantVolume'
  | 'setAudioOnly'
  // Recording
  | 'startRecording'
  | 'stopRecording'
  // Chat
  | 'sendChatMessage'
  | 'initiatePrivateChat'
  | 'cancelPrivateChat'
  | 'sendEndpointTextMessage'
  // Video Sharing
  | 'startShareVideo'
  | 'stopShareVideo'
  // Participants
  | 'kickParticipant'
  | 'grantModerator'
  | 'muteEveryone'
  | 'setFollowMe'
  | 'askToUnmute'
  | 'approveVideo'
  | 'rejectParticipant'
  | 'sendCameraFacingMode'
  | 'overwriteNames'
  | 'sendParticipantToRoom'
  // Breakout Rooms
  | 'addBreakoutRoom'
  | 'autoAssignToBreakoutRooms'
  | 'closeBreakoutRoom'
  | 'joinBreakoutRoom'
  | 'removeBreakoutRoom'
  // Moderation
  | 'toggleModeration'
  | 'answerKnockingParticipant'
  | 'endConference'
  // Configuration
  | 'overwriteConfig'
  | 'setSubtitles'
  | 'setTileView'
  | 'resizeFilmStrip'
  | 'resizeLargeVideo'
  | 'setAssumedBandwidthBps'
  // Notifications
  | 'showNotification'
  | 'hideNotification'
  // Utility
  | 'email'
  | 'sendTones';

// ============================================================================
// Device Types
// ============================================================================

export interface JitsiDevice {
  deviceId: string;
  groupId: string;
  kind: 'audioinput' | 'audiooutput' | 'videoinput';
  label: string;
}

export interface JitsiDeviceList {
  audioInput: JitsiDevice[];
  audioOutput: JitsiDevice[];
  videoInput: JitsiDevice[];
}

export interface JitsiCurrentDevices {
  audioInput?: JitsiDevice;
  audioOutput?: JitsiDevice;
  videoInput?: JitsiDevice;
}

// ============================================================================
// Room Info Types
// ============================================================================

export interface JitsiParticipant {
  participantId: string;
  displayName: string;
  formattedDisplayName: string;
  avatarURL?: string;
}

export interface JitsiRoomInfo {
  roomName: string;
  id: string;
  isMainRoom: boolean;
  participants: Record<string, JitsiParticipant>;
}

// ============================================================================
// JitsiMeetExternalAPI Class
// ============================================================================

/**
 * Main Jitsi Meet External API class
 * See: https://jitsi.github.io/handbook/docs/dev-guide/dev-guide-iframe/
 */
export declare class JitsiMeetExternalAPI {
  constructor(domain: string, options: JitsiMeetOptions);

  // Event methods
  addListener(event: JitsiEvent, listener: (data: any) => void): void;
  removeListener(event: JitsiEvent, listener: (data: any) => void): void;
  addEventListener(event: JitsiEvent, listener: (data: any) => void): void;
  removeEventListener(event: JitsiEvent, listener: (data: any) => void): void;
  on(event: JitsiEvent, listener: (data: any) => void): void;

  // Command execution
  executeCommand(command: JitsiCommand, ...args: any[]): void;
  executeCommands(commands: Record<string, any[]>): void;

  // Core methods
  dispose(): void;
  getIFrame(): HTMLIFrameElement;
  getSupportedCommands(): string[];
  getSupportedEvents(): string[];

  // Device management
  getAvailableDevices(): Promise<JitsiDeviceList>;
  getCurrentDevices(): Promise<JitsiCurrentDevices>;
  setAudioInputDevice(label: string, deviceId: string): Promise<void>;
  setAudioOutputDevice(label: string, deviceId: string): Promise<void>;
  setVideoInputDevice(label: string, deviceId: string): Promise<void>;
  setVirtualBackground(enabled: boolean, backgroundImage?: string): Promise<void>;

  // Participant info
  getRoomsInfo(): JitsiRoomInfo[];
  getNumberOfParticipants(): number;
  getDisplayName(participantId: string): string;
  getEmail(participantId: string): string;
  getContentSharingParticipants(): string[];

  // Conference state
  getSessionId(): string;
  getVideoQuality(): number;
  isAudioDisabled(): Promise<boolean>;
  isAudioMuted(): Promise<boolean>;
  isVideoMuted(): Promise<boolean>;
  isAudioAvailable(): Promise<boolean>;
  isVideoAvailable(): Promise<boolean>;
  isP2pActive(): Promise<boolean>;
  isParticipantsPaneOpen(): Promise<boolean>;

  // Device capabilities
  isDeviceChangeAvailable(deviceType: string): Promise<boolean>;
  isDeviceListAvailable(): Promise<boolean>;
  isMultipleAudioInputSupported(): Promise<boolean>;

  // Breakout rooms
  listBreakoutRooms(): Promise<any[]>;

  // Capture
  captureLargeVideoScreenshot(): Promise<string>;
}
