// ABOUTME: React hook for integrating Jitsi Meet into React applications
// ABOUTME: Manages Jitsi API lifecycle, event handlers, and configuration

import { useState, useEffect } from 'react'
import type { JitsiMeetExternalAPI, JitsiMeetOptions, ParticipantRoleChangedEvent } from './types'

export interface UseJitsiOptions extends Omit<JitsiMeetOptions, 'parentNode'> {
  domain?: string
  parentNode: string
  subject?: string
  password?: string
  displayName?: string
  onMeetingEnd?: () => void
}

export interface UseJitsiResult {
  jitsi: JitsiMeetExternalAPI | null
  error: string | null
  loading: boolean
}

const useJitsi = ({
  domain = 'meet.jit.si',
  parentNode,
  subject,
  password,
  displayName,
  onMeetingEnd,
  ...options
}: UseJitsiOptions): UseJitsiResult => {
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [jitsi, setJitsi] = useState<JitsiMeetExternalAPI | null>(null)

  useEffect(() => {
    if (!window.JitsiMeetExternalAPI) {
      setError('JitsiMeetExternalAPI is not available, check if https://meet.jit.si/external_api.js was loaded')
      return
    }

    const parentElement = document.getElementById(parentNode)
    if (!parentElement) {
      setError(`Parent node is not available, check container have the correct id: "${parentNode}"`)
      return
    }

    const jitsiOptions: JitsiMeetOptions = {
      ...options,
      parentNode: parentElement
    }

    const client = new window.JitsiMeetExternalAPI(domain, jitsiOptions)
    setJitsi(client)
    setLoading(false)
    setError(null)

    subject && client.executeCommand('subject', subject)

    client.addEventListener('videoConferenceJoined', () => {
      displayName && client.executeCommand('displayName', displayName)
    })

    client.addEventListener('participantRoleChanged', function (event: ParticipantRoleChangedEvent) {
      if (password && event.role === 'moderator') {
        client.executeCommand('password', password)
      }
    })

    client.addEventListener('passwordRequired', () => {
      password && client.executeCommand('password', password)
    })

    onMeetingEnd && client.addEventListener('readyToClose', onMeetingEnd)

    return () => client && client.dispose()
  }, [window.JitsiMeetExternalAPI])

  return { jitsi, error, loading }
}

export default useJitsi
