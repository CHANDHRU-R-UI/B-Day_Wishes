import { useState, useEffect, useCallback } from 'react'
import Particles from './components/Particles'
import Watermark from './components/Watermark'
import LockScreen from './components/LockScreen'
import LoadingScreen from './components/LoadingScreen'
import StartScreen from './components/StartScreen'
import BirthdayScreen from './components/BirthdayScreen'
import MemoriesScreen from './components/MemoriesScreen'
import LetterScreen from './components/LetterScreen'
import MessageScreen from './components/MessageScreen'
import FinalScreen from './components/FinalScreen'
import './App.css'

function App() {
  const [screen, setScreen] = useState('lock')

  const goToScreen = useCallback((screenName) => {
    setScreen(screenName)
  }, [])

  return (
    <>
      <Particles />
      <div className="app-container">
        {screen === 'lock' && <LockScreen onUnlock={() => goToScreen('loading')} />}
        {screen === 'loading' && <LoadingScreen onComplete={() => goToScreen('start')} />}
        {screen === 'start' && <StartScreen onStart={() => goToScreen('birthday')} />}
        {screen === 'birthday' && <BirthdayScreen onNext={() => goToScreen('memories')} />}
        {screen === 'memories' && <MemoriesScreen onMessage={() => goToScreen('letter')} />}
        {screen === 'letter' && <LetterScreen onOpen={() => goToScreen('message')} />}
        {screen === 'message' && <MessageScreen onClose={() => goToScreen('letter')} onContinue={() => goToScreen('final')} />}
        {screen === 'final'   && <FinalScreen onRestart={() => goToScreen('lock')} />}
      </div>
      <div id="confetti" className="confetti-container" />
      <Watermark />
    </>
  )
}

export default App
