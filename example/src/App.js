import React, { useState } from 'react'

import { Jutsu } from 'react-jutsu'

const App = () => {
  const [room, setRoom] = useState('')
  const [name, setName] = useState('')
  const [call, setCall] = useState(false)
  const [password, setPassword] = useState('')

  const handleClick = event => {
    event.preventDefault()
    if (room && name) setCall(true)
  }

  // Optional: Advanced configuration for better Chrome compatibility
  // Uncomment and customize based on your needs
  //
  // Note: Chrome may have issues with 3+ participants in P2P mode.
  // For production use with Chrome, consider these settings:
  //
  // const jitsiConfig = {
  //   // Optimize P2P settings for Chrome
  //   p2p: {
  //     enabled: true,
  //     iceTransportPolicy: 'all'  // Use both TURN and STUN servers
  //   },
  //   // Limit video streams to improve performance
  //   channelLastN: 4,  // Max number of video streams to receive
  //   // Reduce video resolution to improve stability
  //   resolution: 480,
  //   // Additional helpful settings:
  //   // startWithAudioMuted: false,
  //   // startWithVideoMuted: false,
  //   // disableDeepLinking: true
  // }
  //
  // Then pass to Jutsu component:
  // <Jutsu configOverwrite={jitsiConfig} ... />
  //
  // See: https://github.com/jitsi/jitsi-meet/blob/master/config.js
  // See: https://github.com/this-fifo/jutsu/issues/135

  return (
    <div>
      <h2>&lt;Jutsu /&gt; Demo !</h2>
      <blockquote>View the <a href='https://github.com/this-fifo/jutsu'>source</a> for Jutsu and check <a href='https://github.com/jitsi/jitsi-meet/blob/master/doc/api.md'>jitsi-meet</a> for the Jitsi Meet API</blockquote>
      {call ? (<Jutsu
        roomName={room}
        password={password}
        displayName={name}
        onMeetingEnd={() => console.log('Meeting has ended')}
        loadingComponent={<p>ʕ •ᴥ•ʔ jitsi is loading ...</p>}
        // Add configOverwrite here if needed (see comments above)
      />)
        : (
          <form>
            <input id='room' type='text' placeholder='Room' value={room} onChange={(e) => setRoom(e.target.value)} />
            <input id='name' type='text' placeholder='Name' value={name} onChange={(e) => setName(e.target.value)} />
            <input id='password' type='text' placeholder='Password (optional)' value={password} onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handleClick} type='submit'>
              Start / Join
            </button>
          </form>
        )}
      <p>Made with <span role='img' aria-label='coffee'>☕</span> by <a href='https://github.com/this-fifo'>Filipe Herculano</a></p>
      <small><i>Note: works only on a desktop browser for now, checkout <a href='https://github.com/jitsi/jitsi-meet/pull/3518'>this PR</a> for more information</i></small>
    </div>
  )
}

export default App
