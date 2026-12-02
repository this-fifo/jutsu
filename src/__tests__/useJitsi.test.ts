// ABOUTME: Comprehensive test suite for the useJitsi hook
// ABOUTME: Tests all hook functionality including initialization, events, and cleanup

import { describe, test, expect, beforeEach, mock } from 'bun:test'
import { renderHook, waitFor } from '@testing-library/react'
import useJitsi from '../useJitsi'

describe('useJitsi', () => {
  let mockJitsiAPI: any
  let mockEventListeners: Map<string, Function>
  let mockParentElement: HTMLElement

  beforeEach(() => {
    // Reset event listeners map
    mockEventListeners = new Map()

    // Create mock parent element
    mockParentElement = document.createElement('div')
    mockParentElement.id = 'jitsi-container'
    document.body.appendChild(mockParentElement)

    // Mock document.getElementById
    const originalGetElementById = document.getElementById.bind(document)
    document.getElementById = mock((id: string) => {
      if (id === 'jitsi-container') {
        return mockParentElement
      }
      return originalGetElementById(id)
    })

    // Create mock Jitsi API instance
    mockJitsiAPI = {
      dispose: mock(() => {}),
      executeCommand: mock((...args: any[]) => {}),
      addEventListener: mock((event: string, listener: Function) => {
        mockEventListeners.set(event, listener)
      }),
      removeEventListener: mock((event: string, listener: Function) => {
        mockEventListeners.delete(event)
      })
    }

    // Mock window.JitsiMeetExternalAPI constructor
    ;(window as any).JitsiMeetExternalAPI = mock((domain: string, options: any) => {
      return mockJitsiAPI
    })
  })

  test('returns loading state initially', async () => {
    const { result } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'jitsi-container'
      })
    )

    // After successful initialization, loading should be false
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
      expect(result.current.error).toBe(null)
      expect(result.current.jitsi).toBe(mockJitsiAPI)
    })
  })

  test('returns error when JitsiMeetExternalAPI not available', async () => {
    // Remove JitsiMeetExternalAPI from window
    delete (window as any).JitsiMeetExternalAPI

    const { result } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'jitsi-container'
      })
    )

    await waitFor(() => {
      expect(result.current.error).toBe(
        'JitsiMeetExternalAPI is not available, check if https://meet.jit.si/external_api.js was loaded'
      )
      expect(result.current.loading).toBe(true)
      expect(result.current.jitsi).toBe(null)
    })
  })

  test('returns error when parentNode element not found', async () => {
    const { result } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'non-existent-container'
      })
    )

    await waitFor(() => {
      expect(result.current.error).toBe(
        'Parent node is not available, check container have the correct id: "non-existent-container"'
      )
      expect(result.current.loading).toBe(true)
      expect(result.current.jitsi).toBe(null)
    })
  })

  test('creates Jitsi instance with correct config', async () => {
    const { result } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'jitsi-container',
        width: '100%',
        height: '600px',
        configOverwrite: { startWithAudioMuted: true }
      })
    )

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
      expect(result.current.error).toBe(null)
      expect(result.current.jitsi).toBe(mockJitsiAPI)
    })

    // Verify JitsiMeetExternalAPI was called with correct arguments
    expect((window as any).JitsiMeetExternalAPI).toHaveBeenCalledWith('meet.jit.si', {
      roomName: 'test-room',
      parentNode: mockParentElement,
      width: '100%',
      height: '600px',
      configOverwrite: { startWithAudioMuted: true }
    })
  })

  test('executes subject command when provided', async () => {
    const { result } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'jitsi-container',
        subject: 'Test Meeting'
      })
    )

    await waitFor(() => {
      expect(result.current.jitsi).toBe(mockJitsiAPI)
    })

    expect(mockJitsiAPI.executeCommand).toHaveBeenCalledWith('subject', 'Test Meeting')
  })

  test('executes displayName command after videoConferenceJoined', async () => {
    const { result } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'jitsi-container',
        displayName: 'John Doe'
      })
    )

    await waitFor(() => {
      expect(result.current.jitsi).toBe(mockJitsiAPI)
    })

    // Trigger videoConferenceJoined event
    const videoConferenceJoinedListener = mockEventListeners.get('videoConferenceJoined')
    expect(videoConferenceJoinedListener).toBeDefined()
    videoConferenceJoinedListener!()

    expect(mockJitsiAPI.executeCommand).toHaveBeenCalledWith('displayName', 'John Doe')
  })

  test('handles password for moderators (participantRoleChanged event)', async () => {
    const { result } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'jitsi-container',
        password: 'secret123'
      })
    )

    await waitFor(() => {
      expect(result.current.jitsi).toBe(mockJitsiAPI)
    })

    // Trigger participantRoleChanged event with moderator role
    const roleChangedListener = mockEventListeners.get('participantRoleChanged')
    expect(roleChangedListener).toBeDefined()
    roleChangedListener!({ role: 'moderator' })

    expect(mockJitsiAPI.executeCommand).toHaveBeenCalledWith('password', 'secret123')
  })

  test('does not execute password command for non-moderators', async () => {
    const { result } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'jitsi-container',
        password: 'secret123'
      })
    )

    await waitFor(() => {
      expect(result.current.jitsi).toBe(mockJitsiAPI)
    })

    // Clear previous calls
    mockJitsiAPI.executeCommand.mockClear()

    // Trigger participantRoleChanged event with participant role
    const roleChangedListener = mockEventListeners.get('participantRoleChanged')
    expect(roleChangedListener).toBeDefined()
    roleChangedListener!({ role: 'participant' })

    expect(mockJitsiAPI.executeCommand).not.toHaveBeenCalled()
  })

  test('handles passwordRequired event', async () => {
    const { result } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'jitsi-container',
        password: 'secret123'
      })
    )

    await waitFor(() => {
      expect(result.current.jitsi).toBe(mockJitsiAPI)
    })

    // Trigger passwordRequired event
    const passwordRequiredListener = mockEventListeners.get('passwordRequired')
    expect(passwordRequiredListener).toBeDefined()
    passwordRequiredListener!()

    expect(mockJitsiAPI.executeCommand).toHaveBeenCalledWith('password', 'secret123')
  })

  test('calls onMeetingEnd callback on readyToClose', async () => {
    const onMeetingEnd = mock(() => {})

    const { result } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'jitsi-container',
        onMeetingEnd
      })
    )

    await waitFor(() => {
      expect(result.current.jitsi).toBe(mockJitsiAPI)
    })

    // Trigger readyToClose event
    const readyToCloseListener = mockEventListeners.get('readyToClose')
    expect(readyToCloseListener).toBeDefined()
    readyToCloseListener!()

    expect(onMeetingEnd).toHaveBeenCalled()
  })

  test('cleans up (disposes) on unmount', async () => {
    const { result, unmount } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'jitsi-container'
      })
    )

    await waitFor(() => {
      expect(result.current.jitsi).toBe(mockJitsiAPI)
    })

    unmount()

    expect(mockJitsiAPI.dispose).toHaveBeenCalled()
  })

  test('does not dispose if jitsi instance was never created', () => {
    const { unmount } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'non-existent-container'
      })
    )

    unmount()

    expect(mockJitsiAPI.dispose).not.toHaveBeenCalled()
  })

  test('uses custom domain when provided', async () => {
    const { result } = renderHook(() =>
      useJitsi({
        domain: 'custom.jitsi.domain',
        roomName: 'test-room',
        parentNode: 'jitsi-container'
      })
    )

    await waitFor(() => {
      expect(result.current.jitsi).toBe(mockJitsiAPI)
    })

    expect((window as any).JitsiMeetExternalAPI).toHaveBeenCalledWith(
      'custom.jitsi.domain',
      expect.objectContaining({
        roomName: 'test-room'
      })
    )
  })

  test('passes additional options to JitsiMeetExternalAPI', async () => {
    const { result } = renderHook(() =>
      useJitsi({
        roomName: 'test-room',
        parentNode: 'jitsi-container',
        jwt: 'test-token',
        noSSL: true,
        userInfo: {
          displayName: 'Test User',
          email: 'test@example.com'
        }
      })
    )

    await waitFor(() => {
      expect(result.current.jitsi).toBe(mockJitsiAPI)
    })

    expect((window as any).JitsiMeetExternalAPI).toHaveBeenCalledWith('meet.jit.si', {
      roomName: 'test-room',
      parentNode: mockParentElement,
      jwt: 'test-token',
      noSSL: true,
      userInfo: {
        displayName: 'Test User',
        email: 'test@example.com'
      }
    })
  })
})
